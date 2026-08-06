import { z } from "zod";

// Schema for submitting requirements
export const submitRequirementsSchema = z.object({
  requirements: z
    .array(
      z.object({
        title: z.string().min(1, "Title is required"),
        value: z.string().optional(),
        fileUrl: z.string().optional(),
      })
    )
    .min(1, "At least one requirement is required"),
  requirementsNote: z.string().optional(),
});

export type SubmitRequirementsSchemaType = z.infer<typeof submitRequirementsSchema>;

// Schema for submitting delivery
export const submitDeliverySchema = z.object({
  status: z.literal("SUBMITTED"),
  submittedFileUrl: z.string().url("Valid file URL is required"),
  creatorFeedback: z.string().optional(),
});

export type SubmitDeliverySchemaType = z.infer<typeof submitDeliverySchema>;

// Schema for completing order
export const completeOrderSchema = z.object({
  status: z.literal("COMPLETED"),
  advertiserFeedback: z.string().optional(),
});

export type CompleteOrderSchemaType = z.infer<typeof completeOrderSchema>;

// Item Requirements Schema
export const submitItemRequirementsSchema = z.object({
  description: z.string().min(1, "Description is required"),
  links: z.array(z.string()).optional(),
  files: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.array(z.string()).optional(),
        mimeType: z.string().optional(),
        size: z.number().optional(),
        url: z.string().optional(),
      })
    )
    .optional(),
});

export type SubmitItemRequirementsSchemaType = z.infer<typeof submitItemRequirementsSchema>;

// Item Decision Schema
export const submitDecisionSchema = z.object({
  status: z.any().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  remark: z.string().optional(),
});

export type SubmitDecisionSchemaType = z.infer<typeof submitDecisionSchema>;

// Item Progress Schema
export const updateProgressSchema = z.object({
  remark: z.string().optional(),
  percent: z.number().min(0, "Percent cannot be less than 0").max(100, "Percent cannot exceed 100"),
});

export type UpdateProgressSchemaType = z.infer<typeof updateProgressSchema>;

// Item Delivery Schema
export const submitItemDeliverySchema = z.object({
  feedback: z.string().optional(),
  attachments: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.array(z.string()).optional(),
        mimeType: z.string().optional(),
        size: z.number().optional(),
        url: z.string().optional(),
      })
    )
    .optional(),
});

export type SubmitItemDeliverySchemaType = z.infer<typeof submitItemDeliverySchema>;














