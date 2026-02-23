import { z } from "zod";

export const adSlotSchema = z.object({
  title: z.string().min(1, "title should not be empty"),
  features: z.array(z.string()).min(1, "features should not be empty"),
  platforms: z.array(z.string()).min(1, "platforms should not be empty"),
  contentTypes: z.array(z.string()).min(1, "contentTypes should not be empty"),
  partnerType: z.string().min(1, "Partner type is required"),
  price: z.coerce.number().min(0, "Price must not be less than 0"),
  duration: z.string().min(1, "Duration is required"),
  maxRevisions: z.coerce.number().min(0, "Max revisions must not be less than 0").int("Max revisions must be a whole number"),
  coverageArea: z.string().min(1, "Coverage area is required"),
  audienceSize: z.string().min(1, "Audience size is required"),
  timeWindow: z.string().min(1, "Time window is required"),
  selectedStates: z.array(z.string()).optional(),
  selectedCities: z.array(z.string()).optional(),
  locationId: z.number().optional(),
  thumbnailUrl: z.any().optional(),
  thumbnailFile: z.any().optional(),
});

export type AdSlotSchemaType = z.infer<typeof adSlotSchema>;








