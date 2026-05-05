/**
 * =========================================================
 * CREATIVE TAGS (FOR MEDIA / ADS / CONTENT)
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
export const CREATIVE_TAG_GROUPS = {
  // 🎯 AD PURPOSE
  PURPOSE: [
    "PROMOTION",
    "AWARENESS",
    "LAUNCH",
    "ANNOUNCEMENT",
    "DISCOUNT",
    "EVENT",
  ],

  // 📱 PLATFORM
  PLATFORM: [
    "INSTAGRAM",
    "FACEBOOK",
    "TIKTOK",
    "YOUTUBE",
    "TWITTER",
    "WHATSAPP",
  ],

  // 🎨 STYLE
  STYLE: ["MODERN", "MINIMAL", "CORPORATE", "LUXURY", "BOLD", "CREATIVE"],

  // 🎥 CONTENT TYPE
  CONTENT: ["VIDEO_AD", "SHORT_VIDEO", "REEL", "STORY", "BANNER", "CAROUSEL"],

  // 🛍 INDUSTRY
  INDUSTRY: [
    "E_COMMERCE",
    "REAL_ESTATE",
    "FINTECH",
    "FOOD",
    "FASHION",
    "EDUCATION",
    "HEALTH",
    "TECH",
  ],

  // 🎯 TARGET
  TARGET: ["YOUTH", "ADULTS", "BUSINESS", "STARTUPS", "ENTERTAINMENT"],
};

/**
 * =========================================================
 * GROUPED OPTIONS (BEST FOR YOUR UI)
 * =========================================================
 */
export const CREATIVE_TAG_GROUPED_OPTIONS = Object.entries(
  CREATIVE_TAG_GROUPS,
).map(([group, tags]) => ({
  label: formatLabel(group),
  options: tags.map((tag) => ({
    value: tag,
    label: formatLabel(tag),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS (OPTIONAL)
 * =========================================================
 */
export const CREATIVE_TAG_OPTIONS = Object.values(CREATIVE_TAG_GROUPS)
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
export const getCreativeTagLabel = (tag?: string) => formatLabel(tag);
