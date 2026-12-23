import { app } from "../../../app.js";
import { prisma } from "../../../lib/prisma.js";
import request from "supertest";
import { describe, test, expect, beforeEach, afterAll } from "vitest";
import { hashPassword } from "../../../utils/hashPassword.js";
import e from "express";

describe("POST /api/v1/auth/logout", async () => {
  const password = "logoutPassword123$#";
  const validUser = {
    email: "logoutemail@gmail.com",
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

  test("accepts valid user logout", async () => {
    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });
    const sessionCountBeforeLogout = await prisma.session.count({
      where: {
        userId: user!.id,
      },
    });

    const res = await agent.post("/api/v1/auth/logout");
    const cookies = String(res.headers["set-cookie"]);
    const sessionCountAfterLogout = await prisma.session.count({
      where: {
        userId: user!.id,
      },
    });

    expect(res.status).toBe(200);
    expect(cookies).toContain("accessToken=;");
    expect(cookies).toContain("refreshToken=;");
    expect(user).toBeDefined();
    expect(sessionCountBeforeLogout).toBe(1);
    expect(sessionCountAfterLogout).toBe(0);
  });

  test("allows logged out user to logout", async () => {
    const res = await request(app).post("/api/v1/auth/logout");

    expect(res.status).toBe(200);
  });

  test("logout only the current session", async () => {
    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });
    const agent1 = await request.agent(app);
    const loginRes1 = await agent1.post("/api/v1/auth/login").send({
      email: validUser.email,
      password,
    });
    const sessionCountBeforeLogout = await prisma.session.count({
      where: {
        userId: user!.id,
      },
    });

    const res = await agent.post("/api/v1/auth/logout");

    const sessionCountAfterLogout = await prisma.session.count({
      where: {
        userId: user!.id,
      },
    });
    expect(res.status).toBe(200);
    expect(loginRes1.status).toBe(200);
    expect(sessionCountBeforeLogout).toBe(2);
    expect(sessionCountAfterLogout).toBe(1);

    console.log(sessionCountBeforeLogout);
  });
});
