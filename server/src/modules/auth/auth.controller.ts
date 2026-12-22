import type { Request, Response } from "express";
import { signupSchema } from "./auth.validation.js";
import { BadRequest } from "../../errors/errors.js";
import * as authService from "../auth/auth.service.js";

export const signup = async (req: Request, res: Response) => {
  const { data, success, error } = signupSchema.safeParse(req.body);
  if (!success) {
    throw new BadRequest(error.issues[0]?.message);
  }
  const user = await authService.signupService({
    email: data.email,
    password: data.password,
  });

  res.status(201).json({
    success: true,
    message: "Signup successful",
    data: {
      user,
    },
  });
};
