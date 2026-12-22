import { app } from "../../../app.js";
import { prisma } from "../../../lib/prisma.js";
import request from "supertest";
import { describe, test, expect, beforeEach, afterAll } from "vitest";

describe("POST /api/v1/auth/signup", () => {
  const validUser = {
    email: "signupemail@gmail.com",
    password: "SignupPassword123$#",
    provider: "email",
  };

  beforeEach(async () => {
    await prisma.user.deleteMany({
      where: {
        email: validUser.email,
      },
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("accepts a valid user signup", async () => {
    const res = await request(app).post("/api/v1/auth/signup").send({
      email: validUser.email,
      password: validUser.password,
      confirmPassword: validUser.password,
    });

    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });
    expect(user).not.toBeNull();
    expect(res.status).toBe(201);
    expect(user?.password).not.toBe(validUser.password);
  });

  test("rejects non-matching password", async () => {
    const res = await request(app).post("/api/v1/auth/signup").send({
      email: validUser.email,
      password: validUser.password,
      confirmPassword: "NonMatching123$#",
    });

    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });

    expect(user).toBe(null);
    expect(res.status).toBe(400);
  });
  test("rejects missing field", async () => {
    const res = await request(app).post("/api/v1/auth/signup").send({
      email: validUser.email,
      password: validUser.password,
    });

    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });

    expect(user).toBe(null);
    expect(res.status).toBe(400);
  });

  test("rejects invalid email", async () => {
    const res = await request(app).post("/api/v1/auth/signup").send({
      email: "invlaid email",
      password: validUser.password,
      confirmPassword: validUser.password,
    });

    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });

    expect(user).toBe(null);
    expect(res.status).toBe(400);
  });
  test("rejects weak password", async () => {
    const res = await request(app).post("/api/v1/auth/signup").send({
      email: validUser.email,
      password: "weak password",
      confirmPassword: validUser.password,
    });

    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });

    expect(user).toBe(null);
    expect(res.status).toBe(400);
  });
  test("rejects duplicate email", async () => {
    await prisma.user.create({
      data: {
        email: validUser.email,
        password: validUser.password,
        provider: "email",
      },
    });

    const res = await request(app).post("/api/v1/auth/signup").send({
      email: validUser.email,
      password: validUser.password,
      confirmPassword: validUser.password,
    });

    const user = await prisma.user.findUnique({
      where: {
        email: validUser.email,
      },
    });

    expect(res.status).toBe(409);
    expect(user).not.toBe(null);
  });
});
