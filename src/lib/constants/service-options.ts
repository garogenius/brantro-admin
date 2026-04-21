import { ServiceType } from "@/types/enums/service-type.enum";

/**
 * =========================================================
 * PRICING UNIT ENUM
 * =========================================================
 */
export enum PricingUnit {
  PER_PROJECT = "PER_PROJECT",
  PER_HOUR = "PER_HOUR",
  PER_DAY = "PER_DAY",
  PER_WEEK = "PER_WEEK",
  PER_DESIGN = "PER_DESIGN",
  PER_VIDEO = "PER_VIDEO",
  PER_POST = "PER_POST",
  PER_REVISION = "PER_REVISION",
}

/**
 * =========================================================
 * PRICING UNIT OPTIONS
 * =========================================================
 */
export const PRICING_UNIT_OPTIONS = [
  { value: PricingUnit.PER_PROJECT, label: "Per Project" },
  { value: PricingUnit.PER_HOUR, label: "Per Hour" },
  { value: PricingUnit.PER_DAY, label: "Per Day" },
  { value: PricingUnit.PER_WEEK, label: "Per Week" },
  { value: PricingUnit.PER_DESIGN, label: "Per Design" },
  { value: PricingUnit.PER_VIDEO, label: "Per Video" },
  { value: PricingUnit.PER_POST, label: "Per Post" },
  { value: PricingUnit.PER_REVISION, label: "Per Revision" },
];

/**
 * =========================================================
 * SERVICE TYPE OPTIONS (FLAT)
 * =========================================================
 */
export const SERVICE_TYPE_OPTIONS = Object.values(ServiceType).map((value) => ({
  value,
  label: formatLabel(value),
}));

/**
 * =========================================================
 * SERVICE TYPE GROUPING (FOR ADVANCED UI)
 * =========================================================
 */
export const SERVICE_TYPE_GROUPS = {
  BRAND_DESIGN: [
    ServiceType.LOGO_DESIGN,
    ServiceType.BRAND_IDENTITY,
    ServiceType.BRAND_GUIDELINES,
    ServiceType.BANNER_DESIGN,
    ServiceType.FLYER_DESIGN,
    ServiceType.POSTER_DESIGN,
    ServiceType.UI_UX_DESIGN,
    ServiceType.PACKAGING_DESIGN,
    ServiceType.PRINT_DESIGN,
    ServiceType.CAPTION_WRITING,
  ],

  VIDEO_MOTION: [
    ServiceType.VIDEO_AD,
    ServiceType.VIDEO_EDITING,
    ServiceType.MOTION_GRAPHICS,
    ServiceType.ANIMATED_AD,
    ServiceType.SHORT_FORM_VIDEO,
    ServiceType.LONG_FORM_VIDEO,
    ServiceType.EXPLAINER_VIDEO,
  ],

  UGC_CONTENT: [
    ServiceType.UGC_VIDEO,
    ServiceType.UGC_PHOTO,
    ServiceType.PRODUCT_REVIEW,
    ServiceType.TESTIMONIAL_VIDEO,
    ServiceType.LIFESTYLE_CONTENT,
    ServiceType.UNBOXING_VIDEO,
  ],

  AUDIO: [
    ServiceType.VOICE_OVER,
    ServiceType.AUDIO_AD,
    ServiceType.JINGLE_PRODUCTION,
    ServiceType.SOUND_DESIGN,
  ],
};

/**
 * =========================================================
 * GROUPED SELECT OPTIONS
 * =========================================================
 */
export const SERVICE_TYPE_GROUPED_OPTIONS = Object.entries(
  SERVICE_TYPE_GROUPS,
).map(([group, types]) => ({
  label: formatLabel(group),
  options: types.map((type) => ({
    value: type,
    label: formatLabel(type),
  })),
}));

/**
 * =========================================================
 * SERVICE REQUIREMENTS (BUYER INPUTS)
 * =========================================================
 */
export const SERVICE_REQUIREMENTS: Record<ServiceType, string[]> = {
  [ServiceType.LOGO_DESIGN]: [
    "Brand name",
    "Industry / business type",
    "Brand description",
    "Color preference (optional)",
    "Logo style reference (optional)",
  ],

  [ServiceType.BRAND_IDENTITY]: [
    "Brand name",
    "Industry / niche",
    "Target audience",
    "Existing logo (if any)",
    "Brand personality description",
  ],

  [ServiceType.BRAND_GUIDELINES]: [
    "Brand name",
    "Existing logo files",
    "Brand colors (if available)",
    "Typography preference (optional)",
  ],

  [ServiceType.BANNER_DESIGN]: [
    "Brand name",
    "Banner purpose",
    "Text content",
    "Preferred dimensions (optional)",
  ],

  [ServiceType.FLYER_DESIGN]: [
    "Brand name",
    "Event or promotion details",
    "Text content",
    "Preferred size (optional)",
  ],

  [ServiceType.POSTER_DESIGN]: [
    "Brand name",
    "Poster purpose",
    "Headline & content",
    "Color preference (optional)",
  ],

  [ServiceType.UI_UX_DESIGN]: [
    "Project description",
    "Target audience",
    "Platform (web/mobile)",
    "Reference apps/websites (optional)",
  ],

  [ServiceType.PACKAGING_DESIGN]: [
    "Brand name",
    "Product name",
    "Product description",
    "Packaging type/size",
  ],

  [ServiceType.PRINT_DESIGN]: [
    "Brand name",
    "Print purpose",
    "Content",
    "Print size",
  ],

  [ServiceType.CAPTION_WRITING]: [
    "Brand name",
    "Content topic",
    "Target audience",
    "Tone preference (optional)",
  ],

  [ServiceType.VIDEO_AD]: [
    "Brand name",
    "Product/service",
    "Key message",
    "Duration preference",
  ],

  [ServiceType.VIDEO_EDITING]: [
    "Raw video files",
    "Editing style",
    "Music preference (optional)",
  ],

  [ServiceType.MOTION_GRAPHICS]: [
    "Brand name",
    "Text/script",
    "Animation style",
  ],

  [ServiceType.ANIMATED_AD]: ["Brand name", "Key message", "Ad duration"],

  [ServiceType.SHORT_FORM_VIDEO]: ["Brand name", "Talking points", "Platform"],

  [ServiceType.LONG_FORM_VIDEO]: ["Topic", "Script/outline", "Audience"],

  [ServiceType.EXPLAINER_VIDEO]: [
    "Product/service",
    "Key explanation points",
    "Audience",
  ],

  [ServiceType.UGC_VIDEO]: [
    "Brand name",
    "Product details",
    "Talking points",
    "Brand guidelines",
  ],

  [ServiceType.UGC_PHOTO]: ["Brand name", "Product images", "Style preference"],

  [ServiceType.PRODUCT_REVIEW]: [
    "Product details",
    "Key features",
    "Guidelines (optional)",
  ],

  [ServiceType.TESTIMONIAL_VIDEO]: [
    "Brand name",
    "Service/product",
    "Experience points",
  ],

  [ServiceType.LIFESTYLE_CONTENT]: [
    "Brand name",
    "Usage scenario",
    "Target audience",
  ],

  [ServiceType.UNBOXING_VIDEO]: ["Product details", "Key highlights"],

  [ServiceType.VOICE_OVER]: ["Script", "Tone", "Language/accent"],

  [ServiceType.AUDIO_AD]: ["Brand name", "Script", "Duration"],

  [ServiceType.JINGLE_PRODUCTION]: ["Brand name", "Tagline", "Mood/style"],

  [ServiceType.SOUND_DESIGN]: [
    "Project description",
    "Sound type",
    "Usage context",
  ],
};

/**
 * =========================================================
 * HELPERS
 * =========================================================
 */

export function formatLabel(value?: string) {
  if (!value) return "";
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export function getServiceTypeLabel(type?: ServiceType | string) {
  return formatLabel(type);
}

export function getPricingUnitLabel(unit?: PricingUnit | string) {
  return formatLabel(unit);
}
