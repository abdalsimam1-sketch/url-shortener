import jwt from "jsonwebtoken";
import crypto from "crypto";

const accessSecret = process.env.ACCESS_SECRET;
if (!accessSecret) {
  throw new Error("ACCESS_SECRET in not defined");
}

const refreshSecret = process.env.REFRESH_SECRET;
if (!refreshSecret) {
  throw new Error("REFRESH_SECRET in not defined");
}

export const generateAccessToken = (payload: { id: string; email: string }) => {
  const accessToken = jwt.sign(payload, accessSecret, {
    expiresIn: "15m",
  });
  return accessToken;
};

export const generateRefreshToken = (payload: {
  id: string;
  email: string;
}) => {
  const refreshToken = jwt.sign(payload, refreshSecret, {
    expiresIn: "7d",
    jwtid: crypto.randomUUID(),
  });

  return refreshToken;
};
