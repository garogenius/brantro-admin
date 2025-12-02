import { z } from "zod";

export const messageReplySchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

export type MessageReplySchemaType = z.infer<typeof messageReplySchema>;
