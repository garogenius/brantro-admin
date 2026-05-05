/**
 * =========================================================
 * TEMPLATE TAGS CONSTANTS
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
export const TEMPLATE_TAG_GROUPS = {
  // 🎨 DESIGN TYPES
  DESIGN: [
    "LOGO_TEMPLATE",
    "FLYER_TEMPLATE",
    "POSTER_TEMPLATE",
    "BANNER_TEMPLATE",
    "BUSINESS_CARD",
    "BROCHURE",
    "SOCIAL_MEDIA_POST",
    "INSTAGRAM_POST",
    "INSTAGRAM_STORY",
  ],

  // 💼 BUSINESS
  BUSINESS: [
    "INVOICE",
    "RECEIPT",
    "PROPOSAL",
    "PITCH_DECK",
    "PRESENTATION",
    "LETTERHEAD",
  ],

  // 📱 SOCIAL MEDIA
  SOCIAL_MEDIA: [
    "FACEBOOK_AD",
    "INSTAGRAM_AD",
    "TIKTOK_POST",
    "YOUTUBE_THUMBNAIL",
    "WHATSAPP_FLYER",
  ],

  // 📦 MARKETING
  MARKETING: ["PROMO", "SALES", "DISCOUNT", "EVENT", "LAUNCH", "ADVERTISEMENT"],

  // 🛍 ECOMMERCE
  ECOMMERCE: ["PRODUCT_CATALOG", "PRODUCT_FLYER", "PRICE_LIST", "MENU"],

  // 🧩 EDITABLE / TOOLS
  TOOLS: [
    "CANVA_EDITABLE",
    "PHOTOSHOP_EDITABLE",
    "ILLUSTRATOR_EDITABLE",
    "PRINT_READY",
    "DIGITAL_USE",
  ],
};

/**
 * =========================================================
 * GROUPED OPTIONS (BEST UX)
 * =========================================================
 */
export const TEMPLATE_TAG_GROUPED_OPTIONS = Object.entries(
  TEMPLATE_TAG_GROUPS,
).map(([group, tags]) => ({
  label: formatLabel(group),
  options: tags.map((tag) => ({
    value: tag,
    label: formatLabel(tag),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS
 * =========================================================
 */
export const TEMPLATE_TAG_OPTIONS = Object.values(TEMPLATE_TAG_GROUPS)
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
export const getTemplateTagLabel = (tag?: string) => formatLabel(tag);
