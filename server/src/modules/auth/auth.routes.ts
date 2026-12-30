import { Router } from "express";
import * as authController from "../auth/auth.controller.js";
import { requireAuth } from "../../middleware/requireAuth.js";
import { rateLimit } from "express-rate-limit";
export const authRouter = Router();

const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  skip: () => process.env.NODE_ENV === "test",
});

const signupRateLimit = rateLimit({
  windowMs: 1 * 60 * 60 * 1000,
  limit: 5,
  skip: () => process.env.NODE_ENV === "test",
});

authRouter.post("/signup", signupRateLimit, authController.signup);
authRouter.post("/login", loginRateLimit, authController.login);
authRouter.post("/logout", authController.logout);
authRouter.post("/refresh", authController.refresh);
authRouter.get("/me", requireAuth, authController.getMe);
