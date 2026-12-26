import { app } from "../../../app.js";
import { prisma } from "../../../lib/prisma.js";
import request from "supertest";
import { describe, test, expect, beforeEach, afterAll } from "vitest";
import { hashPassword } from "../../../utils/hashPassword.js";

describe("POST /api/v1/auth/refresh", async () => {
  const password = "Refresh123$#";
  const validUser = {
    email: "refresh@gmail.com",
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

  test("accepts valid session refresh", async () => {
    const res1 = await agent.post("/api/v1/auth/refresh");
    const res2 = await agent.post("/api/v1/auth/refresh");

    expect(res1.status).toBe(200);
    expect(res2.status).toBe(200);

    const res1RefreshToken = res1.headers["set-cookie"][1].split(";")[0];
    const res2RefreshToken = res2.headers["set-cookie"][1].split(";")[0];

    expect(res1RefreshToken).not.toBe(res2RefreshToken);
  });

  test("rejects missing cookies", async () => {
    const res = await request(app).post("/api/v1/auth/refresh");

    expect(res.status).toBe(401);
  });

  test("rejects refresh after logout", async () => {
    const logoutRes = await agent.post("/api/v1/auth/logout");
    const res = await agent.post("/api/v1/auth/refresh");

    expect(logoutRes.status).toBe(200);
    expect(res.status).toBe(401);
  });
});
