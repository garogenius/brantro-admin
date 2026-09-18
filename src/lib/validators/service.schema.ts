import { z } from "zod";

export const serviceSchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    userId: z.number().optional(),
    categoryId: z.preprocess(
      (val) => Number(val),
      z.number().min(1, "Category is required"),
    ),
    description: z.string().optional(),
    type: z.string().min(1, "Type is required"),
    price: z.coerce.number().min(0, "Price must be >= 0"),
    discount: z.coerce.number().min(0).optional().nullable(),
    pricingUnit: z.string().optional().or(z.literal("")),
    deliveryTime: z.coerce.number().min(0, "Delivery days must be >= 0"),
    deliveryTimeUnit: z.string().optional().or(z.literal("")),
    revisionCount: z.coerce.number().min(0).optional().nullable(),
    deliveryFormats: z.array(z.string()).optional().nullable(),
    features: z.array(z.string()).optional().nullable(),
    requirements: z.array(z.string()).optional().nullable(),
    sampleUrl: z.string().optional().or(z.literal("")),
    thumbnail: z.string().optional().or(z.literal("")),
    gallery: z.array(z.string()).optional().nullable(),
    specifications: z.string().optional().nullable(),
    coverageAreas: z.array(z.string()).optional().nullable(),
    estimatedReach: z.coerce.number().min(0).optional().nullable(),
    tags: z.array(z.string()).optional().nullable(),
    sampleFile: z.any().optional().nullable(),
    thumbnailFile: z.any().optional().nullable(),
    galleryFiles: z.array(z.any()).optional().nullable(),
    
    // New fields
    offeringType: z.string().optional().nullable(),
    riderRequirements: z.string().optional().nullable(),
    sampleTracks: z.array(z.string()).optional().nullable(),
    showReels: z.array(z.string()).optional().nullable(),
    
    sampleTracksFiles: z.array(z.any()).optional().nullable(),
    showReelsFiles: z.array(z.any()).optional().nullable(),
  })
  .refine(
    (data) =>
      !!data.thumbnailFile ||
      (data.thumbnail && String(data.thumbnail).trim() !== ""),
    {
      message: "Thumbnail is required",
      path: ["thumbnailFile"],
    },
  );

export type ServiceSchemaType = z.infer<typeof serviceSchema>;
