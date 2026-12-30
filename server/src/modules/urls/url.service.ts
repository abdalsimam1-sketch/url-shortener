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
