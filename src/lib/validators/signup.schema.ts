import { z } from "zod";

// ─── Shared base ──────────────────────────────────────────────
const baseSignupSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  emailAddress: z.string().email("Valid email is required"),
  phoneNumber: z.string().min(7, "Phone number is required"),
  password: z.string().min(4, "Password must be at least 4 characters"),
  confirmPassword: z.string().min(4, "Please confirm your password"),
  country: z.string().default("Nigeria"),
  state: z.string().min(1, "State is required"),
  city: z.string().min(1, "City is required"),
  address: z.string().min(3, "Address is required"),
  authProvider: z.literal("INTERNAL").default("INTERNAL"),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// ─── Influencer ───────────────────────────────────────────────
export const influencerSignupSchema = baseSignupSchema.extend({
  role: z.literal("INFLUENCER"),
  influencerInfo: z.object({
    displayName: z.string().min(1, "Display name is required"),
    primaryPlatform: z.string().min(1, "Primary platform is required"),
    contentCategory: z.string().optional(),
    niche: z.string().min(1, "Niche is required"),
    audienceSizeRange: z.string().min(1, "Audience size is required"),
    averageEngagementRate: z.number().optional(),
    contentFormats: z.array(z.string()).optional().default([]),
    portfolioLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    availabilityType: z.string().optional(),
  }),
});

// ─── Artist ───────────────────────────────────────────────────
export const artistSignupSchema = baseSignupSchema.extend({
  role: z.literal("ARTIST"),
  artistInfo: z.object({
    stageName: z.string().min(1, "Stage name is required"),
    primaryProfession: z.string().min(1, "Primary profession is required"),
    specialization: z.string().optional(),
    genres: z.array(z.string()).optional().default([]),
    yearsOfExperience: z.number().optional(),
    numberOfProductions: z.number().optional(),
    availabilityType: z.string().optional(),
    portfolioLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    managementType: z.enum(["SELF", "TALENT_MANAGER", "AGENCY"]).default("SELF"),
  }),
});

// ─── Radio Station ────────────────────────────────────────────
export const radioStationSignupSchema = baseSignupSchema.extend({
  role: z.literal("RADIO_STATION"),
  radioStationInfo: z.object({
    businessName: z.string().min(1, "Business name is required"),
    businessAddress: z.string().optional(),
    rcNumber: z.string().optional(),
    tinNumber: z.string().optional(),
    contactPhone: z.string().optional(),
    businessWebsite: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    operatingRegions: z.array(z.string()).optional().default([]),
    yearsOfOperation: z.number().optional(),
    broadcastBand: z.string().optional(),
    primaryLanguage: z.string().optional(),
    contentFocus: z.array(z.string()).optional().default([]),
    averageDailyListenership: z.number().optional(),
  }),
});

// ─── TV Station ───────────────────────────────────────────────
export const tvStationSignupSchema = baseSignupSchema.extend({
  role: z.literal("TV_STATION"),
  tvStationInfo: z.object({
    businessName: z.string().min(1, "Business name is required"),
    businessAddress: z.string().optional(),
    rcNumber: z.string().optional(),
    tinNumber: z.string().optional(),
    contactPhone: z.string().optional(),
    businessWebsite: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    operatingRegions: z.array(z.string()).optional().default([]),
    broadcastType: z.string().optional(),
    channelType: z.string().optional(),
    contentFocus: z.array(z.string()).optional().default([]),
    averageDailyViewership: z.number().optional(),
    yearsOfOperation: z.number().optional(),
  }),
});

// ─── Media House ──────────────────────────────────────────────
export const mediaHouseSignupSchema = baseSignupSchema.extend({
  role: z.literal("MEDIA_HOUSE"),
  mediaHouseInfo: z.object({
    businessName: z.string().min(1, "Business name is required"),
    businessAddress: z.string().optional(),
    rcNumber: z.string().optional(),
    tinNumber: z.string().optional(),
    contactPhone: z.string().optional(),
    businessWebsite: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    operatingRegions: z.array(z.string()).optional().default([]),
    mediaTypes: z.array(z.string()).optional().default([]),
    contentFocus: z.array(z.string()).optional().default([]),
    estimatedMonthlyReach: z.number().optional(),
    yearsOfOperation: z.number().optional(),
  }),
});

// ─── Host ─────────────────────────────────────────────────────
export const hostSignupSchema = baseSignupSchema.extend({
  role: z.literal("HOST"),
  idType: z.string().optional(),
  idNumber: z.string().optional(),
  tinNumber: z.string().optional(),
  refferedById: z.string().optional(),
  hostInfo: z.object({
    businessName: z.string().min(1, "Business name is required"),
    businessAddress: z.string().optional(),
    businessWebsite: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    telephoneNumber: z.string().optional(),
    industry: z.string().optional(),
    signagePermitNumber: z.string().optional(),
  }),
});

// ─── Producer ─────────────────────────────────────────────────
export const producerSignupSchema = baseSignupSchema.extend({
  role: z.literal("PRODUCER"),
  accountType: z.enum(["INDIVIDUAL", "BUSINESS"]).default("BUSINESS"),
  producerInfo: z.object({
    businessName: z.string().optional(),
    businessAddress: z.string().optional(),
    businessWebsite: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    idType: z.string().optional(),
    idNumber: z.string().optional(),
    tinNumber: z.string().optional(),
    serviceTypes: z.array(z.string()).optional().default([]),
    yearsOfExperience: z.number().optional(),
    numberOfProductions: z.number().optional(),
    portfolioLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    specialization: z.string().optional(),
  }),
});

// ─── Talent Manager ───────────────────────────────────────────
export const talentManagerSignupSchema = baseSignupSchema.extend({
  role: z.literal("TALENT_MANAGER"),
  accountType: z.enum(["INDIVIDUAL", "BUSINESS"]).default("BUSINESS"),
  talentManagerInfo: z.object({
    businessName: z.string().optional(),
    businessAddress: z.string().optional(),
    businessWebsite: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    idType: z.string().optional(),
    idNumber: z.string().optional(),
    tinNumber: z.string().optional(),
    serviceTypes: z.array(z.string()).optional().default([]),
    yearsOfExperience: z.number().optional(),
    portfolioLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  }),
});

// ─── Creative ─────────────────────────────────────────────────
export const creativeSignupSchema = baseSignupSchema.extend({
  role: z.literal("CREATIVE"),
  creativeInfo: z.object({
    displayName: z.string().min(1, "Display name is required"),
    creativeType: z.string().min(1, "Creative type is required"),
    specialization: z.string().optional(),
    toolsUsed: z.array(z.string()).optional().default([]),
    yearsOfExperience: z.number().optional(),
    numberOfProjects: z.number().optional(),
    portfolioLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    availabilityType: z.string().optional(),
    contactPhone: z.string().optional(),
    skills: z.array(z.string()).optional().default([]),
  }),
});

// ─── UGC Creator ──────────────────────────────────────────────
export const ugcCreatorSignupSchema = baseSignupSchema.extend({
  role: z.literal("UGC_CREATOR"),
  ugcCreatorInfo: z.object({
    displayName: z.string().min(1, "Display name is required"),
    contentStyle: z.array(z.string()).optional().default([]),
    niches: z.array(z.string()).optional().default([]),
    contentFormats: z.array(z.string()).optional().default([]),
    yearsOfExperience: z.number().optional(),
    portfolioLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    availabilityType: z.string().optional(),
  }),
});

// ─── Union type ───────────────────────────────────────────────
export type SignupRole =
  | "INFLUENCER" | "ARTIST" | "RADIO_STATION" | "TV_STATION"
  | "MEDIA_HOUSE" | "HOST" | "PRODUCER" | "TALENT_MANAGER"
  | "CREATIVE" | "UGC_CREATOR";
