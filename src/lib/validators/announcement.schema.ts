import { z } from "zod";

export const announcementSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  actionURL: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  actionText: z.string().optional(),
  audience: z.enum(["USER", "HOST", "DESIGNER"], { required_error: "Audience is required" }),
  category: z.string().optional(),
});

export type AnnouncementSchemaType = z.infer<typeof announcementSchema>;
