import { z } from "zod";

export const templateSchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),

    // Accepts 0 from defaultValues and coerces to number
    categoryId: z.preprocess(
      (val) => Number(val),
      z.number().min(1, "Category is required")
    ),

    type: z.string().min(1, "Type is required"),

    designUrl: z.string().optional(),
    fileUrl: z.string().optional(),
    thumbnail: z.string().optional(),
    tags: z.string().optional(),
    features: z.string().optional(),
    specifications: z.string().optional(),
    videoClip: z.string().url().or(z.literal("")).optional(),
    videoFile: z.any().nullable(),

    // Accept 0, null, undefined — convert to number
    price: z.preprocess(
      (val) => (val === null || val === undefined ? undefined : Number(val)),
      z.number().optional()
    ),

    discount: z.preprocess(
      (val) => (val === null || val === undefined ? undefined : Number(val)),
      z.number().optional()
    ),

    thumbnailFile: z.any().nullable(),
    designFile: z.any().nullable(),
  })
  .refine(
    (data) =>
      !!data.thumbnailFile || (data.thumbnail && data.thumbnail.trim() !== ""),
    {
      message: "Thumbnail is required",
      path: ["thumbnailFile"],
    }
  )
  .refine(
    (data) =>
      !!data.designFile ||
      (data.designUrl && data.designUrl.trim() !== "") ||
      (data.fileUrl && data.fileUrl.trim() !== ""),
    {
      message: "Design file or URL is required",
      path: ["designFile"],
    }
  );

export type TemplateSchemaType = z.infer<typeof templateSchema>;
