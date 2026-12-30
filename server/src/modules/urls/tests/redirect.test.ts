import { app } from "../../../app.js";
import { describe, test, expect, afterAll, beforeEach } from "vitest";
import request from "supertest";
import { prisma } from "../../../lib/prisma.js";

describe("GET /:shortCode", async () => {
  const originalUrl =
    "https://www.example.com/products/category/electronics/item/12345?ref=newsletter&utm_source=email&utm_campaign=test";

  beforeEach(async () => {
    await prisma.user.deleteMany();
    await prisma.url.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("redirects to the the original url", async () => {
    const shortenRes = await request(app)
      .post("/api/v1/url/shorten")
      .send({ originalUrl });

    const url = await prisma.url.findFirst({
      where: {
        originalUrl,
      },
    });

    const redirectRes = await request(app).get(`/${url?.shortCode}`);

    expect(shortenRes.status).toBe(201);
    expect(redirectRes.status).toBe(302);
    expect(redirectRes.headers.location).toBe(originalUrl);
  });

  test("rejects unknown short code", async () => {
    const redirectRes = await request(app).get(`/unknownCode`);

    expect(redirectRes.status).toBe(404);
  });
});
