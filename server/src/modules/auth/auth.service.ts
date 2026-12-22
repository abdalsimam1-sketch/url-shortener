import { prisma } from "../../lib/prisma.js";
import { hashPassword } from "../../utils/hashPassword.js";
import type { SignupType } from "./auth.types.js";

export const signupService = async (signupBody: SignupType) => {
  const hashedPassword = await hashPassword(signupBody.password);
  const user = await prisma.user.create({
    data: {
      email: signupBody.email,
      password: hashedPassword,
      provider: "email",
    },
    select: {
      id: true,
      email: true,
      provider: true,
    },
  });
  return user;
};
