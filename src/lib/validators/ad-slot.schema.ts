import { z } from "zod";

export const adSlotSchema = z.object({
  title: z.string().min(1, "title should not be empty"),
  features: z.array(z.string()).min(1, "features should not be empty"),
  platforms: z.array(z.string()).optional().default([]),
  contentTypes: z.array(z.string()).optional().default([]),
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
  userId: z.number().optional(),
  thumbnailUrl: z.any().optional(),
  thumbnailFile: z.any().optional(),
  adFormat: z.string().optional(),
  description: z.string().optional(),
  contentRequirements: z.array(z.string()).optional().default([]),
}).superRefine((data, ctx) => {
  const isPhysical = ["BILLBOARD", "SCREEN", "WALL"].includes(data.partnerType);
  if (!isPhysical) {
    if (!data.platforms || data.platforms.length === 0) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "platforms should not be empty", path: ["platforms"] });
    }
    if (!data.contentTypes || data.contentTypes.length === 0) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "contentTypes should not be empty", path: ["contentTypes"] });
    }
  }
});

export type AdSlotSchemaType = z.infer<typeof adSlotSchema>;








