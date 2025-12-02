import { z } from "zod";

export const faqSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
});

export type FaqSchemaType = z.infer<typeof faqSchema>;
