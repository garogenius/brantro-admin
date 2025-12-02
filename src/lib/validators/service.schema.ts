import { z } from "zod";

export const serviceSchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    type: z.string().min(1, "Type is required"),
    price: z.coerce.number().min(0, "Price must be >= 0"),
    durationDays: z.coerce.number().min(0, "Duration must be >= 0"),
    sampleUrl: z.string().optional().or(z.literal("")),
    thumbnail: z.string().optional().or(z.literal("")),
    tags: z.string().optional().or(z.literal("")),
    sampleFile: z.any().optional().nullable(),
    thumbnailFile: z.any().optional().nullable(),
  })
  .refine(
    (data) => !!data.thumbnailFile || (data.thumbnail && String(data.thumbnail).trim() !== ""),
    {
      message: "Thumbnail is required",
      path: ["thumbnailFile"],
    }
  );

export type ServiceSchemaType = z.infer<typeof serviceSchema>;
