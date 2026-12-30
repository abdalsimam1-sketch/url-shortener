import { app } from "../../../app.js";
import { prisma } from "../../../lib/prisma.js";
import request from "supertest";
import { describe, test, expect, beforeEach, afterAll } from "vitest";
import { hashPassword } from "../../../utils/hashPassword.js";

describe("POST /api/v1/auth/login", async () => {
  const password = "loginPassword123$#";
  const validUser = {
    email: "loginemail@gmail.com",
    password: await hashPassword(password),
    provider: "email",
  } as const;

  beforeEach(async () => {
    await prisma.user.deleteMany({
      where: {
        email: validUser.email,
      },
    });

    await prisma.user.create({
      data: validUser,
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("accepts valid user login", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email: validUser.email,
      password,
    });

    const cookies = String(res.headers["set-cookie"]);

    expect(res.status).toBe(200);
    expect(cookies).toContain("HttpOnly");
    expect(cookies).toContain("refreshToken=");
  });

  test("rejects wrong password", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email: validUser.email,
      password: "WrongPassword123$#",
    });

    expect(res.status).toBe(401);
    expect(res.headers["set-cookie"]).toBeUndefined();
  });

  test("rejects non existing user email", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      email: "nonexistingemail@gmail.com",
      password: "NonExisting123$#",
    });

    expect(res.status).toBe(401);
    expect(res.headers["set-cookie"]).toBeUndefined();
  });

  test("rejects missing email field", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({
      password: "MissingField123$#",
    });

    expect(res.status).toBe(400);
    expect(res.headers["set-cookie"]).toBeUndefined();
  });
});
