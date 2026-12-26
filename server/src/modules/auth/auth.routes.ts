import { Router } from "express";
import * as authController from "../auth/auth.controller.js";
import { requireAuth } from "../../middleware/requireAuth.js";
export const authRouter = Router();

authRouter.post("/signup", authController.signup);
authRouter.post("/login", authController.login);
authRouter.post("/logout", authController.logout);
authRouter.post("/refresh", authController.refresh);
authRouter.get("/me", requireAuth, authController.getMe);
