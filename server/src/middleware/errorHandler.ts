import { CustomError } from "../errors/errors.js";
import type { Request, Response, NextFunction } from "express";

export const errorHandler = async (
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

  console.error(error);
  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    data: {},
  });
};
