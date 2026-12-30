import { describe, test, expect } from "vitest";
import { server } from "../../tests/server";
import { http, HttpResponse } from "msw/http";
import { api } from "../api";

const headers = {
  "Access-Control-Allow-Origin": window.location.origin,
  "Access-Control-Allow-Credentials": "true",
};
const url = "http://localhost:5000/api/v1/auth";

describe("refresh", () => {
  let refreshCount = 0;
  let refreshed = false;

  test("refreshes only once when two requests get 401", async () => {
    server.use(
      http.get(`${url}/me`, async () => {
        return HttpResponse.json(
          {},
          {
            status: refreshed ? 200 : 401,
            headers,
          },
        );
      }),

      http.post(`${url}/refresh`, async () => {
        refreshCount++;
        refreshed = true;
        return HttpResponse.json(
          {},
          {
            status: 200,
            headers,
          },
        );
      }),
    );
    await Promise.all([api.get("/auth/me"), api.get("/auth/me")]);
    expect(refreshCount).toBe(1);
  });
});
