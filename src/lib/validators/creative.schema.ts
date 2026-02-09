import { z } from "zod";

export const creativeSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  type: z.string().min(1, "Type is required"), // IMAGE, VIDEO, HTML5, etc.
  format: z.string().min(1, "Format is required"), // STANDARD, RICH, etc.
  fileUrl: z.string().optional().or(z.literal("")),
  thumbnail: z.string().optional().or(z.literal("")),
  price: z.coerce.number().min(0, "Price must not be less than 0"),
  durationInSeconds: z.coerce.number().min(0, "Duration must be >= 0"),
  width: z.coerce.number().optional().nullable(),
  height: z.coerce.number().optional().nullable(),
  fileSizeMB: z.coerce.number().optional(),
  fileFile: z.any().optional().nullable(),
  thumbnailFile: z.any().optional().nullable(),
});

export type CreativeSchemaType = z.infer<typeof creativeSchema>;
