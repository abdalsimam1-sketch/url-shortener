import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { readFileSync } from "node:fs";
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { authRouter } from "./modules/auth/auth.routes.js";
import { urlRouter, redirectRouter } from "./modules/urls/url.routes.js";

export const app = express();

const spec = YAML.parse(readFileSync("openapi.yaml", "utf8"));
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.use(helmet());
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(spec));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    skip: () => process.env.NODE_ENV === "test",
  }),
);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    data: {},
  });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/url", urlRouter);
app.use("/", redirectRouter);

app.all("*splat", notFound);
app.use(errorHandler);
