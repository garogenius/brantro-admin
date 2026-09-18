import { z } from "zod";

export const notificationCreateSchema = z.object({
  to: z.string().min(1, "Recipient is required"),
  subject: z.string().min(1, "Subject is required"),
  body: z.string().min(1, "Body is required"),
});

export type NotificationCreateSchemaType = z.infer<typeof notificationCreateSchema>;
