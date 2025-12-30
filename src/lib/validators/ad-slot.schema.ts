import { z } from "zod";

export const adSlotSchema = z.object({
  partnerType: z.string().min(1, "Partner type is required"),
  platform: z.string().min(1, "Platform is required"),
  contentType: z.string().min(1, "Content type is required"),
  price: z.coerce.number().min(0, "Price must not be less than 0"),
  duration: z.string().min(1, "Duration is required"),
  maxRevisions: z.coerce.number().min(0, "Max revisions must not be less than 0").int("Max revisions must be a whole number"),
  coverageArea: z.string().min(1, "Coverage area is required"),
  audienceSize: z.string().min(1, "Audience size is required"),
  timeWindow: z.string().min(1, "Time window is required"),
});

export type AdSlotSchemaType = z.infer<typeof adSlotSchema>;




