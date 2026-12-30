import { NotFound } from "../../errors/errors.js";
import { prisma } from "../../lib/prisma.js";
import crypto from "crypto";

export const shortenUrlService = async (
  originalUrl: string,
  userId?: string,
) => {
  const shortCode = crypto.randomBytes(5).toString("base64url");

  const url = await prisma.url.create({
    data: {
      originalUrl,
      shortCode,
      userId,
    },
  });

  return url;
};

export const redirectService = async (shortCode: string) => {
  const url = await prisma.url.findUnique({
    where: {
      shortCode,
    },
    select: {
      originalUrl: true,
    },
  });

  if (!url) {
    throw new NotFound();
  }

  return url;
};
