/**
 * =========================================================
 * CREATIVE FEATURES (FOR MEDIA / ADS)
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
 * FEATURE GROUPS
 * =========================================================
 */
export const CREATIVE_FEATURE_GROUPS = {
  // 🎥 VIDEO FEATURES
  VIDEO: [
    "SUBTITLES",
    "VOICE_OVER",
    "BACKGROUND_MUSIC",
    "TRANSITIONS",
    "MOTION_GRAPHICS",
    "ANIMATIONS",
    "COLOR_GRADING",
  ],

  // 🖼 IMAGE / DESIGN FEATURES
  IMAGE: [
    "HIGH_RESOLUTION",
    "TRANSPARENT_BACKGROUND",
    "PRINT_READY",
    "SOCIAL_MEDIA_OPTIMIZED",
    "THUMBNAIL_READY",
  ],

  // 📱 SOCIAL MEDIA FEATURES
  SOCIAL: [
    "PLATFORM_OPTIMIZED",
    "HASHTAGS_INCLUDED",
    "CAPTION_INCLUDED",
    "CTA_INCLUDED",
    "TREND_BASED",
  ],

  // 🌐 AD FEATURES
  ADS: [
    "CLICKABLE_CTA",
    "BRAND_LOGO_INCLUDED",
    "WATERMARKED",
    "A_B_TEST_READY",
  ],

  // 🔊 AUDIO FEATURES
  AUDIO: ["STEREO_SOUND", "NOISE_REDUCTION", "HIGH_QUALITY_AUDIO"],
};

/**
 * =========================================================
 * GROUPED OPTIONS (BEST FOR UI)
 * =========================================================
 */
export const CREATIVE_FEATURE_GROUPED_OPTIONS = Object.entries(
  CREATIVE_FEATURE_GROUPS,
).map(([group, features]) => ({
  label: formatLabel(group),
  options: features.map((f) => ({
    value: f,
    label: formatLabel(f),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS (OPTIONAL)
 * =========================================================
 */
export const CREATIVE_FEATURE_OPTIONS = Object.values(CREATIVE_FEATURE_GROUPS)
  .flat()
  .map((f) => ({
    value: f,
    label: formatLabel(f),
  }));

/**
 * =========================================================
 * HELPER
 * =========================================================
 */
export const getCreativeFeatureLabel = (f?: string) => formatLabel(f);
