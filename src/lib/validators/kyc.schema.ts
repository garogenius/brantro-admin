import { z } from "zod";

export const kycInitiateSchema = z.object({
  documentNumber: z.string().min(1, "Document number is required"),
  fullName: z.string().min(1, "Full name is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
});

export type KycInitiateSchemaType = z.infer<typeof kycInitiateSchema>;

export const kycOtpSchema = z.object({
  documentNumber: z.string().min(1, "Document number is required"),
  otp: z.string().min(4, "OTP is required"),
});

export type KycOtpSchemaType = z.infer<typeof kycOtpSchema>;

export const kycFaceSchema = z.object({
  documentNumber: z.string().min(1, "Document number is required"),
  imageBase64: z.string().min(1, "Image is required"),
});

export type KycFaceSchemaType = z.infer<typeof kycFaceSchema>;

export const kycOverrideSchema = z.object({
  status: z.string().min(1, "Status is required"),
  remark: z.string().min(1, "Remark is required"),
});

export type KycOverrideSchemaType = z.infer<typeof kycOverrideSchema>;





