import type { Request, Response, NextFunction } from "express";
import { Unauthorized } from "../errors/errors.js";
import jwt from "jsonwebtoken";

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { accessToken } = req.cookies;
  try {
    const payload = jwt.verify(
      accessToken,
      process.env.ACCESS_SECRET as string,
    ) as {
      id: string;
      email: string;
    };

    req.user = payload;
  } catch (error) {
    throw new Unauthorized("Invalid or expired tokens");
  }
  next();
};
