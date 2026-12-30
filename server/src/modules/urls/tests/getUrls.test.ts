import { app } from "../../../app.js";
import { describe, test, expect, afterAll, beforeEach } from "vitest";
import request, { agent } from "supertest";
import { prisma } from "../../../lib/prisma.js";
import { hashPassword } from "../../../utils/hashPassword.js";

describe("GET /api/v1/url", async () => {
  const originalUrl =
    "https://www.example.com/products/category/electronics/item/12345?ref=newsletter&utm_source=email&utm_campaign=test";

  const password = "GetUrl123$#";
  const validUser = {
    email: `geturls@example.com`,
    password: await hashPassword(password),
    provider: "email",
  } as const;

  const validUser1 = {
    email: `geturls1@example.com`,
    password: await hashPassword(password),
    provider: "email",
  } as const;

  let agent = request.agent(app);
  let agent1 = request.agent(app);

  beforeEach(async () => {
    await prisma.user.deleteMany();
    await prisma.url.deleteMany();

    await prisma.user.createMany({
      data: [validUser1, validUser],
    });

    const loginRes = await agent.post("/api/v1/auth/login").send({
      email: validUser.email,
      password,
    });

    const loginRes1 = await agent1.post("/api/v1/auth/login").send({
      email: validUser1.email,
      password,
    });

    expect(loginRes.status).toBe(200);
    expect(loginRes1.status).toBe(200);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("returns a user's urls", async () => {
    await agent.post("/api/v1/url/shorten").send({ originalUrl });
    const res = await agent.get("/api/v1/url");

    expect(res.body.data.urls).toHaveLength(1);
  });

  test("enforces row level security", async () => {
    await agent1.post("/api/v1/url/shorten").send({ originalUrl });
    const res = await agent.get("/api/v1/url");

    expect(res.body.data.urls).toHaveLength(0);
  });

  test("rejects a logged out user", async () => {
    const res = await request(app).get("/api/v1/url");

    expect(res.status).toBe(401);
  });
});
