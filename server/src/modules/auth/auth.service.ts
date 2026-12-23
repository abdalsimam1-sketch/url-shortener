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
