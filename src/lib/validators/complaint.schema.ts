import { z } from "zod";

export const complaintSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  department: z.enum(["MANAGEMENT", "ENGINEERING", "TECHNICAL SUPPORT", "MARKETING"]),
  estateId: z.coerce.number().optional().nullable(),
  photos: z.array(z.string().url()).optional().default([]),
});

export type ComplaintSchemaType = z.infer<typeof complaintSchema>;
