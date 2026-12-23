import { test, describe, expect } from "vitest";
import { generateAccessToken, generateRefreshToken } from "../generateJWT.js";
import jwt from "jsonwebtoken";

describe("generateAccessToken", () => {
  const validPayload = {
    id: "generateAccessTokenId",
    email: "generatejwt@example.com",
  };
  test("generates a valid accessToken", () => {
    const accessToken = generateAccessToken(validPayload);

    const decodedAccessToken = jwt.verify(
      accessToken,
      process.env.ACCESS_SECRET!,
    );
    expect(accessToken).toBeDefined();
    expect(decodedAccessToken).toMatchObject(validPayload);
  });
});

describe("generateRefreshToken", () => {
  const validPayload = {
    id: "generateRefreshTokenId",
    email: "generaterefresh@example.com",
  };
  test("generates a valid refreshToken", () => {
    const refreshToken = generateRefreshToken(validPayload);

    const decodedRefreshToken = jwt.verify(
      refreshToken,
      process.env.REFRESH_SECRET!,
    );
    expect(refreshToken).toBeDefined();
    expect(decodedRefreshToken).toMatchObject(validPayload);
  });
});
