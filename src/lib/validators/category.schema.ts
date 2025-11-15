import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  description: z.string().optional(),
});

export type CategorySchemaType = z.infer<typeof categorySchema>;
