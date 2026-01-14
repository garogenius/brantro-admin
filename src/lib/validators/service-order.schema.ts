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














