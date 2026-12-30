import { app } from "../../../app.js";
import { describe, test, expect, afterAll, beforeEach } from "vitest";
import request from "supertest";
import { prisma } from "../../../lib/prisma.js";
import { hashPassword } from "../../../utils/hashPassword.js";

describe("POST /api/v1/url/shorten", async () => {
  const originalUrl =
    "https://www.example.com/products/category/electronics/item/12345?ref=newsletter&utm_source=email&utm_campaign=test";

  const password = "ShortenUrl123$#";
  const validUser = {
    email: `shortenurl@example.com`,
    password: await hashPassword(password),
    provider: "email",
  } as const;

  beforeEach(async () => {
    await prisma.user.deleteMany();
    await prisma.url.deleteMany();
  });
  afterAll(async () => {
    await prisma.$disconnect();
  });
  test("shortens a visitor's valid url", async () => {
    const res = await request(app).post("/api/v1/url/shorten").send({
      originalUrl,
    });

    expect(res.body?.data?.newUrl?.length).toBeLessThan(originalUrl.length);
    expect(res.status).toBe(201);
  });

  test("shortens a logged in user's valid url", async () => {
    await prisma.user.create({
      data: validUser,
    });
    const agent = request.agent(app);

    const loginRes = await agent.post("/api/v1/auth/login").send({
      email: validUser.email,
      password,
    });
    const res = await agent.post("/api/v1/url/shorten").send({
      originalUrl,
    });

    expect(loginRes.status).toBe(200);
    expect(res.status).toBe(201);
    expect(res.body?.data?.newUrl?.length).toBeLessThan(originalUrl.length);
    expect(res.body.data.url.userId).toBe(loginRes.body.data.user.id);
  });

  test("rejects invalid original url", async () => {
    const res = await request(app)
      .post("/api/v1/url/shorten")
      .send({ originalUrl: "google.com" });

    expect(res.status).toBe(400);
  });

  test("rejects a bad access token", async () => {
    const res = await request(app)
      .post("/api/v1/url/shorten")
      .set("Cookie", "accessToken=badToken")
      .send({ originalUrl });

    expect(res.status).toBe(401);
  });
});
