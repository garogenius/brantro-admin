import { z } from "zod";

export const vettingPlanSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce
    .number()
    .min(0, "Price must not be negative"),
  durationHours: z
    .coerce
    .number()
    .min(1, "Duration is required")
    .int("Duration must be a whole number"),
  note: z.string().optional().nullable(),
});

export type VettingPlanSchemaType = z.infer<typeof vettingPlanSchema>;




