import z from "zod";

export const urlSchema = z.object({
  originalUrl: z.url({ protocol: /^https?$/ }).max(2048),
});
