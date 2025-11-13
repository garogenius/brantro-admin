import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
  authProvider: z.enum(["INTERNAL", "EXTERNAL"]),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
