import { Router } from "express";
export const urlRouter = Router();
export const redirectRouter = Router();
import * as urlController from "./url.controller.js";
import { optionalAuth } from "../../middleware/optionalAuth.js";
import { requireAuth } from "../../middleware/requireAuth.js";
import { rateLimit } from "express-rate-limit";

const guestLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  skip: (req) => Boolean(req.user) || process.env.NODE_ENV === "test",
});

urlRouter.post("/shorten", optionalAuth, guestLimit, urlController.shortenUrl);
urlRouter.get("/", requireAuth, urlController.getUrls);

redirectRouter.get("/:shortCode", urlController.redirect);
