import { ServiceType } from "@/types/enums/service-type.enum";

/**
 * BUYER REQUIREMENTS PER SERVICE TYPE
 * Collected AFTER order is placed
 */
export const SERVICE_REQUIREMENTS: Record<ServiceType, string[]> = {
  /* ================= BRAND & DESIGN ================= */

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
    "Banner purpose (ad, event, promo)",
    "Text/content to include",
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
    "Headline & text content",
    "Color preference (optional)",
  ],

  [ServiceType.UI_UX_DESIGN]: [
    "Project description",
    "Target audience",
    "Platform (web/mobile)",
    "Reference apps or websites (optional)",
  ],

  [ServiceType.PACKAGING_DESIGN]: [
    "Brand name",
    "Product name",
    "Product description",
    "Packaging size/type",
  ],

  [ServiceType.PRINT_DESIGN]: [
    "Brand name",
    "Print purpose",
    "Text content",
    "Print size/specification",
  ],

  [ServiceType.CAPTION_WRITING]: [
    "Brand name",
    "Content topic",
    "Target audience",
    "Tone preference (optional)",
  ],

  /* ================= VIDEO & MOTION ================= */

  [ServiceType.VIDEO_AD]: [
    "Brand name",
    "Product/service description",
    "Key message",
    "Video duration preference",
  ],

  [ServiceType.VIDEO_EDITING]: [
    "Raw video files",
    "Editing style preference",
    "Music preference (optional)",
  ],

  [ServiceType.MOTION_GRAPHICS]: [
    "Brand name",
    "Text/script content",
    "Animation style preference",
  ],

  [ServiceType.ANIMATED_AD]: [
    "Brand name",
    "Key message",
    "Ad duration",
    "Reference animation (optional)",
  ],

  [ServiceType.SHORT_FORM_VIDEO]: [
    "Brand name",
    "Talking points",
    "Platform (TikTok/Reels/Shorts)",
  ],

  [ServiceType.LONG_FORM_VIDEO]: [
    "Video topic",
    "Script or outline",
    "Target audience",
  ],

  [ServiceType.EXPLAINER_VIDEO]: [
    "Product/service description",
    "Key points to explain",
    "Target audience",
  ],

  /* ================= UGC & CREATOR CONTENT ================= */

  [ServiceType.UGC_VIDEO]: [
    "Brand name",
    "Product details",
    "Talking points",
    "Brand dos & don'ts",
  ],

  [ServiceType.UGC_PHOTO]: [
    "Brand name",
    "Product images (if any)",
    "Photo style preference",
  ],

  [ServiceType.PRODUCT_REVIEW]: [
    "Product details",
    "Key features to highlight",
    "Brand guidelines (optional)",
  ],

  [ServiceType.TESTIMONIAL_VIDEO]: [
    "Brand name",
    "Product/service details",
    "Key experience points",
  ],

  [ServiceType.LIFESTYLE_CONTENT]: [
    "Brand name",
    "Product usage scenario",
    "Target audience",
  ],

  [ServiceType.UNBOXING_VIDEO]: [
    "Product details",
    "Key highlights",
    "Brand guidelines (optional)",
  ],

  /* ================= AUDIO ================= */

  [ServiceType.VOICE_OVER]: [
    "Script or text",
    "Preferred tone (calm, energetic)",
    "Language/accent preference",
  ],

  [ServiceType.AUDIO_AD]: [
    "Brand name",
    "Script",
    "Ad duration",
  ],

  [ServiceType.JINGLE_PRODUCTION]: [
    "Brand name",
    "Slogan or tagline",
    "Preferred mood/style",
  ],

  [ServiceType.SOUND_DESIGN]: [
    "Project description",
    "Type of sound needed",
    "Usage context",
  ],
};

