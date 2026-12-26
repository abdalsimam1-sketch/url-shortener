import { Unauthorized } from "../../errors/errors.js";
import { prisma } from "../../lib/prisma.js";
import { hashCryptoToken } from "../../utils/generateCryptoToken.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/generateJWT.js";
import { hashPassword } from "../../utils/hashPassword.js";
import type { SignupLoginType } from "./auth.types.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signupService = async (signupBody: SignupLoginType) => {
  const hashedPassword = await hashPassword(signupBody.password);
  const user = await prisma.user.create({
    data: {
      email: signupBody.email,
      password: hashedPassword,
      provider: "email",
    },
    select: {
      id: true,
      email: true,
      provider: true,
    },
  });
  return user;
};

export const loginService = async (loginBody: SignupLoginType) => {
  const user = await prisma.user.findUnique({
    where: {
      email: loginBody.email,
    },
  });
  if (!user || user.password === null) {
    throw new Unauthorized("Invalid credentials");
  }
  const passwordMatch = await bcrypt.compare(loginBody.password, user.password);
  if (!passwordMatch) {
    throw new Unauthorized("Invalid credentials");
  }
  const accessToken = generateAccessToken({
    id: user.id,
    email: user.email,
  });
  const refreshToken = generateRefreshToken({ id: user.id, email: user.email });
  const refreshTokenHash = hashCryptoToken(refreshToken);

  await prisma.session.create({
    data: {
      userId: user.id,
      refreshTokenHash,
      refreshTokenHashExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      provider: user.provider,
    },
    accessToken,
    refreshToken,
  };
};

export const logoutService = async (refreshToken: string) => {
  if (!refreshToken) {
    return;
  }
  const refreshTokenHash = hashCryptoToken(refreshToken);
  await prisma.session.deleteMany({
    where: {
      refreshTokenHash,
    },
  });
};

export const refreshService = async (refreshToken: string) => {
  if (!refreshToken) {
    throw new Unauthorized("Invalid or expired tokens");
  }
  try {
    jwt.verify(refreshToken, process.env.REFRESH_SECRET as string);
  } catch (error) {
    throw new Unauthorized("Invalid or expired tokens");
  }
  const refreshTokenHash = hashCryptoToken(refreshToken);
  const session = await prisma.session.findFirst({
    where: {
      refreshTokenHash,
    },
  });
  if (!session || session.refreshTokenHashExpiresAt < new Date()) {
    throw new Unauthorized("Invalid or expired tokens");
  }
  const user = await prisma.user.findFirst({
    where: {
      id: session.userId,
    },
  });
  if (!user) {
    throw new Unauthorized("Invalid or expired tokens");
  }
  const newAccessToken = generateAccessToken({
    id: user.id,
    email: user.email,
  });
  const newRefreshToken = generateRefreshToken({
    id: user.id,
    email: user?.email,
  });

  const updated = await prisma.session.updateMany({
    where: {
      id: session.id,
      refreshTokenHash,
    },
    data: {
      refreshTokenHash: hashCryptoToken(newRefreshToken),
      refreshTokenHashExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });
  if (updated.count === 0) {
    throw new Unauthorized("Invalid or expired tokens");
  }

  return { newAccessToken, newRefreshToken };
};

export const getMeService = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      email: true,
      provider: true,
    },
  });
  if (!user) {
    throw new Unauthorized("Invalid or expired tokens");
  }
  return user;
};
