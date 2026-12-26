import { app } from "../../../app.js";
import { prisma } from "../../../lib/prisma.js";
import request from "supertest";
import { describe, test, expect, beforeEach, afterAll } from "vitest";
import { hashPassword } from "../../../utils/hashPassword.js";

describe("GET /api/v1/auth/me", async () => {
  const password = "GetMe123$#";
  const validUser = {
    email: "getme@gmail.com",
    password: await hashPassword(password),
    provider: "email",
  } as const;

  let agent: any;

  beforeEach(async () => {
    await prisma.user.deleteMany({
      where: {
        email: validUser.email,
      },
    });

    await prisma.user.create({
      data: validUser,
    });

    agent = request.agent(app);

    const loginRes = await agent.post("/api/v1/auth/login").send({
      email: validUser.email,
      password,
    });

    expect(loginRes.status).toBe(200);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("returns valid user data", async () => {
    const res = await agent.get("/api/v1/auth/me");

    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
      select: {
        id: true,
        email: true,
        provider: true,
      },
    });

    expect(res.status).toBe(200);
    expect(user).toEqual(res.body.data.user);
    expect(res.body.data.user).not.toHaveProperty("password");
  });

  test("rejects logged out user", async () => {
    const res = await request(app).get("/api/v1/auth/me");

    expect(res.status).toBe(401);
  });

  test("rejects deleted user", async () => {
    await prisma.user.delete({
      where: {
        email: validUser.email,
      },
    });

    const res = await agent.get("/api/v1/auth/me");

    expect(res.status).toBe(401);
  });
});
