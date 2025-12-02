import { z } from "zod";

export const campaignSchema = z.object({
  title: z.string().min(1, "Title is required"),
  objective: z.string().min(1, "Objective is required"),
  type: z.string().optional().or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
  rateUnit: z.string().min(1, "Rate unit is required"), // DAILY, WEEKLY, etc.
  rateAmount: z.coerce.number().min(0, "Rate amount must be >= 0"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  screenIds: z.array(z.number()).optional().default([]),
  creativeIds: z.array(z.number()).optional().default([]),
  advertiserId: z.coerce.number().min(1, "Advertiser is required"),
  totalBudget: z.coerce.number().optional().nullable(),
});

export type CampaignSchemaType = z.infer<typeof campaignSchema>;
