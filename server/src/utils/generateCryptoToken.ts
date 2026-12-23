import crypto from "crypto";

export const hashCryptoToken = (token: string) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};
