import { z } from "zod";

export const socialAccountSchema = z.object({
  platform: z.string().min(1, "Platform is required"),
  handle: z.string().min(1, "Handle is required"),
  profileUrl: z.string().url("Profile URL must be a valid URL").optional().or(z.literal("")),
  followers: z.union([z.string(), z.number()]).transform((val) => {
    // Convert followers string from range selector to number
    return typeof val === 'string' ? parseInt(val, 10) : val;
  }).pipe(z.number().min(0, "Followers must be >= 0")),
  isPrimary: z.boolean().default(false),
  isActive: z.boolean().default(true),
  userId: z.number().optional(),
});

export type SocialAccountSchemaType = z.infer<typeof socialAccountSchema>;

