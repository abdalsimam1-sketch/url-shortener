import type { Response, Request } from "express";
import * as urlService from "./url.service.js";
import { urlSchema } from "./url.validation.js";
import { BadRequest } from "../../errors/errors.js";

export const shortenUrl = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const { error, data, success } = urlSchema.safeParse(req.body);
  if (!success) {
    throw new BadRequest(error.issues[0]?.message);
  }
  const url = await urlService.shortenUrlService(data.originalUrl, userId);
  const newUrl = `${process.env.URL_BASE}/${url.shortCode}`;

  res.status(201).json({
    success: true,
    message: "URL shortened",
    data: { url, newUrl },
  });
};

export const redirect = async (req: Request, res: Response) => {
  const shortCode = req.params.shortCode as string;

  const url = await urlService.redirectService(shortCode);

  res.redirect(url.originalUrl);
};

export const getUrls = async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const { urls, count, totalPages } = await urlService.getUrlsService(userId, {
    page,
    limit,
  });

  res.status(200).json({
    success: true,
    message: "URLs found",
    data: { urls, count, totalPages },
  });
};
