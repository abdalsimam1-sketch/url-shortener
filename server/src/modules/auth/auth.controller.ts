import type { Request, Response } from "express";
import { loginSchema, signupSchema } from "./auth.validation.js";
import { BadRequest } from "../../errors/errors.js";
import * as authService from "../auth/auth.service.js";
import { cookieOptions } from "../../lib/cookieOptions.js";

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

export const login = async (req: Request, res: Response) => {
  const { data, error, success } = loginSchema.safeParse(req.body);
  if (!success) {
    throw new BadRequest(error.issues[0]?.message);
  }

  const { user, accessToken, refreshToken } =
    await authService.loginService(data);

  res.cookie("accessToken", accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    success: true,
    message: "Login successful",
    data: { user },
  });
};

export const logout = async (req: Request, res: Response) => {
  const { refreshToken } = req.cookies;
  await authService.logoutService(refreshToken);

  res.clearCookie("accessToken", cookieOptions);
  res.clearCookie("refreshToken", cookieOptions);

  res.status(200).json({
    success: true,
    message: "Logout successful",
    data: {},
  });
};

export const refresh = async (req: Request, res: Response) => {
  const { refreshToken } = req.cookies;
  const { newRefreshToken, newAccessToken } =
    await authService.refreshService(refreshToken);

  res.cookie("accessToken", newAccessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });
  res.cookie("refreshToken", newRefreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    success: true,
    message: "New tokens issued",
    data: {},
  });
};

export const getMe = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const user = await authService.getMeService(userId);
  res.status(200).json({
    success: true,
    message: "User found",
    data: {
      user,
    },
  });
};
