import z from "zod";

export const signupSchema = z
  .object({
    email: z.string().email().trim().toLowerCase(),
    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
        "Password must contain uppercase, lowercase, number and special character",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not maych",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email().trim().toLowerCase(),
  password: z.string(),
});
