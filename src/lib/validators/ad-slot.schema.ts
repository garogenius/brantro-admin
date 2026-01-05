import { z } from "zod";

export const adSlotSchema = z.object({
  partnerType: z.string().min(1, "Partner type is required"),
  platform: z.union([
    z.string().min(1, "Platform is required"),
    z.array(z.string()).min(1, "At least one platform is required"),
  ]),
  contentType: z.union([
    z.string().min(1, "Content type is required"),
    z.array(z.string()).min(1, "At least one content type is required"),
  ]),
  price: z.coerce.number().min(0, "Price must not be less than 0"),
  duration: z.string().min(1, "Duration is required"),
  maxRevisions: z.coerce.number().min(0, "Max revisions must not be less than 0").int("Max revisions must be a whole number"),
  coverageArea: z.string().min(1, "Coverage area is required"),
  audienceSize: z.string().min(1, "Audience size is required"),
  timeWindow: z.string().min(1, "Time window is required"),
  selectedStates: z.array(z.string()).optional(),
  selectedCities: z.array(z.string()).optional(),
}).transform((data) => {
  // Convert platform and contentType to arrays if they're strings
  return {
    ...data,
    platform: Array.isArray(data.platform) ? data.platform : [data.platform],
    contentType: Array.isArray(data.contentType) ? data.contentType : [data.contentType],
  };
});

export type AdSlotSchemaType = z.infer<typeof adSlotSchema>;








