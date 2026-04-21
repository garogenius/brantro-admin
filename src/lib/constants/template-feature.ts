/**
 * =========================================================
 * TEMPLATE FEATURES CONSTANTS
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
export const TEMPLATE_FEATURE_GROUPS = {
  // 🎨 DESIGN
  DESIGN: [
    "FULLY_EDITABLE",
    "HIGH_RESOLUTION",
    "MODERN_LAYOUT",
    "MINIMAL_STYLE",
    "PROFESSIONAL_DESIGN",
  ],

  // 🧩 EDITABILITY
  EDITABILITY: [
    "CANVA_EDITABLE",
    "PHOTOSHOP_EDITABLE",
    "ILLUSTRATOR_EDITABLE",
    "DRAG_AND_DROP",
    "EASY_TO_CUSTOMIZE",
  ],

  // 📦 FILE & EXPORT
  EXPORT: [
    "PRINT_READY",
    "DIGITAL_USE",
    "MULTIPLE_FORMATS",
    "INCLUDES_SOURCE_FILE",
  ],

  // 📐 LAYOUT & SIZE
  LAYOUT: [
    "A4_SIZE",
    "SQUARE_FORMAT",
    "LANDSCAPE",
    "PORTRAIT",
    "SOCIAL_MEDIA_OPTIMIZED",
  ],

  // 🚀 USABILITY
  USABILITY: [
    "FAST_EDIT",
    "NO_DESIGN_SKILL_REQUIRED",
    "INSTANT_DOWNLOAD",
    "REUSABLE_TEMPLATE",
  ],
};

/**
 * =========================================================
 * GROUPED OPTIONS
 * =========================================================
 */
export const TEMPLATE_FEATURE_GROUPED_OPTIONS = Object.entries(
  TEMPLATE_FEATURE_GROUPS,
).map(([group, features]) => ({
  label: formatLabel(group),
  options: features.map((feature) => ({
    value: feature,
    label: formatLabel(feature),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS
 * =========================================================
 */
export const TEMPLATE_FEATURE_OPTIONS = Object.values(TEMPLATE_FEATURE_GROUPS)
  .flat()
  .map((feature) => ({
    value: feature,
    label: formatLabel(feature),
  }));

/**
 * =========================================================
 * HELPERS
 * =========================================================
 */
export const getTemplateFeatureLabel = (feature?: string) =>
  formatLabel(feature);
