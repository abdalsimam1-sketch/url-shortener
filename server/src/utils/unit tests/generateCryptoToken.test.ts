import { test, describe, expect } from "vitest";
import { hashCryptoToken } from "../generateCryptoToken.js";
import crypto from "crypto";

describe("hashCryptoToken", () => {
  const token = "hashCryptoToken";

  test("returns a valid hash for a valid token", () => {
    const hashedCryptoToken = hashCryptoToken(token);

    expect(hashedCryptoToken).toBeDefined();
    expect(hashedCryptoToken).toBe(
      crypto.createHash("sha256").update(token).digest("hex"),
    );
    expect(hashedCryptoToken).not.toBe(token);
  });
});
