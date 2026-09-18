import { z } from "zod";

export const messageInitiateSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  emailAddress: z.string().email("Invalid email address"),
  address: z.string().min(1, "Address is required"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

export type MessageInitiateSchemaType = z.infer<typeof messageInitiateSchema>;
