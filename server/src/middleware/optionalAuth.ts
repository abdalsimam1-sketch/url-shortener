import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Unauthorized } from "../errors/errors.js";

export const optionalAuth = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { accessToken } = req.cookies;
  if (!accessToken) {
    next();
    return;
  }
  try {
    const payload = jwt.verify(
      accessToken,
      process.env.ACCESS_SECRET as string,
    ) as { id: string; email: string };

    req.user = payload;
  } catch (error) {
    throw new Unauthorized("Invalid or expired token");
  }
  next();
};
