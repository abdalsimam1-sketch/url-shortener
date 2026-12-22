import { CustomError } from "../errors/errors.js";
import type { Request, Response, NextFunction } from "express";
import { Prisma } from "../generated/prisma/client.js";

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof CustomError) {
    return res.status(error.status).json({
      success: false,
      message: error.message,
      data: {},
    });
  }
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  ) {
    return res.status(409).json({
      success: false,
      message: "Resource already exists",
      data: {},
    });
  }
  console.error(error);
  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    data: {},
  });
};
