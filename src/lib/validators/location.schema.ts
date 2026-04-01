import { z } from "zod";
import { LocationType, RateUnit } from "@/types/enums/location.enums";

export const locationSchema = z.object({
  title: z.string().min(1, "Title is required"),
  // BILLBOARD, SCREEN, WALL
  type: z.nativeEnum(LocationType),
  // Accepts 0 from defaultValues and coerces to number
  categoryId: z.preprocess((val) => Number(val), z.number().min(1, "Category is required")),

  description: z.string().min(1, "Description is required"),
  features: z.string().optional(),

  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  country: z.string().min(1, "Country is required"),

  // Rate amount & unit

  baseRateAmount: z.coerce.number().min(0, "Range amount is required"),

  rateUnit: z.nativeEnum(RateUnit),

  totalSlots: z.preprocess(
    (val) => (val === null || val === undefined ? undefined : Number(val)),
    z.number().min(0, "Total slots is required")
  ),

  // Optional server-managed fields
  thumbnail: z.string().optional().nullable(),
  latitude: z.preprocess(
    (val) => (val === null || val === undefined || val === "" ? null : Number(val)),
    z.number().nullable()
  ),
  longitude: z.preprocess(
    (val) => (val === null || val === undefined || val === "" ? null : Number(val)),
    z.number().nullable()
  ),
  // Video/Gallery/Specs
  videoClip: z.string().optional().nullable(),
  gallery: z.array(z.string()).optional().nullable(),
  specifications: z.string().optional().nullable(),

  // Base rate amount
  baseRateAmount: z.preprocess((val) => Number(val), z.number().min(0, "Base rate amount is required")),

  // Include file field so zodResolver does not strip it
  thumbnailFile: z.any().nullable().optional(),
  class: z.string().optional(),
  coverageAreas: z.array(z.string()).optional(),
  estimatedReach: z.preprocess((val) => {
    if (Array.isArray(val)) return val.map(Number);
    if (val !== undefined && val !== null && val !== "") return [Number(val)];
    return undefined;
  }, z.array(z.number()).optional()),
  gallery: z.array(z.string()).optional(),
  videoClip: z.string().optional(),
  galleryFiles: z.array(z.any()).optional(),
  videoClipFile: z.any().optional(),
})
  // Mirror template behavior: require either a new file or an existing thumbnail value
  .refine(
    (data) => !!data.thumbnailFile || (data.thumbnail && String(data.thumbnail).trim() !== ""),
    {
      message: "Thumbnail is required",
      path: ["thumbnailFile"],
    }
  );

export type LocationSchemaType = z.infer<typeof locationSchema>;

