/**
 * =========================================================
 * SERVICE TAGS CONSTANTS
 * =========================================================
 */

const formatLabel = (value?: string) => {
  if (!value) return "";
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (l) => l.toUpperCase());
};

/**
 * =========================================================
 * TAG GROUPS
 * =========================================================
 */
export const SERVICE_TAG_GROUPS = {
  // 🎨 DESIGN
  DESIGN: [
    "LOGO",
    "BRANDING",
    "FLYER",
    "POSTER",
    "SOCIAL_MEDIA_DESIGN",
    "UI_UX",
    "PACKAGING",
  ],

  // 🎥 VIDEO
  VIDEO: [
    "VIDEO_EDITING",
    "VIDEO_AD",
    "SHORT_FORM",
    "LONG_FORM",
    "YOUTUBE",
    "TIKTOK",
    "REELS",
  ],

  // 📱 SOCIAL / CONTENT
  CONTENT: [
    "UGC",
    "CONTENT_CREATION",
    "INFLUENCER",
    "PRODUCT_REVIEW",
    "UNBOXING",
    "LIFESTYLE",
  ],

  // 🎙 AUDIO
  AUDIO: ["VOICE_OVER", "JINGLE", "PODCAST", "AUDIO_AD"],

  // 🚀 MARKETING
  MARKETING: [
    "ADS",
    "CAMPAIGN",
    "PROMOTION",
    "BRAND_AWARENESS",
    "LEAD_GENERATION",
  ],
};

/**
 * =========================================================
 * GROUPED OPTIONS (BEST UX)
 * =========================================================
 */
export const SERVICE_TAG_GROUPED_OPTIONS = Object.entries(
  SERVICE_TAG_GROUPS,
).map(([group, tags]) => ({
  label: formatLabel(group),
  options: tags.map((tag) => ({
    value: tag,
    label: formatLabel(tag),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS (IF NEEDED)
 * =========================================================
 */
export const SERVICE_TAG_OPTIONS = Object.values(SERVICE_TAG_GROUPS)
  .flat()
  .map((tag) => ({
    value: tag,
    label: formatLabel(tag),
  }));

/**
 * =========================================================
 * HELPERS
 * =========================================================
 */
export const getTagLabel = (tag?: string) => formatLabel(tag);
