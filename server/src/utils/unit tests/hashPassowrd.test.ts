import { expect, test, describe } from "vitest";
import { hashPassword } from "../hashPassword.js";

describe("hashPassword", () => {
  test("returns a hashed password", async () => {
    const password = "HashPassword";
    const hashedPassword = await hashPassword(password);

    expect(hashedPassword).toBeDefined();
    expect(password).not.toBe(hashedPassword);
  });
});
