/**
 * =========================================================
 * CREATIVE TYPES ENUM
 * =========================================================
 */
export enum CreativeType {
  // VISUAL
  IMAGE = "IMAGE",
  CAROUSEL = "CAROUSEL",

  // VIDEO
  VIDEO = "VIDEO",
  SHORT_VIDEO = "SHORT_VIDEO",

  // INTERACTIVE
  HTML5 = "HTML5",
  GIF = "GIF",

  // AUDIO
  AUDIO = "AUDIO",

  // DESIGN / FILES
  DOCUMENT = "DOCUMENT",
  SOURCE_FILE = "SOURCE_FILE",

  // SOCIAL SPECIFIC
  STORY = "STORY",
  REEL = "REEL",
}

/**
 * =========================================================
 * LABEL FORMATTER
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
 * GROUPED CREATIVE TYPES (BEST UX)
 * =========================================================
 */
export const CREATIVE_TYPE_GROUPS = {
  VISUAL: [CreativeType.IMAGE, CreativeType.CAROUSEL, CreativeType.GIF],

  VIDEO: [
    CreativeType.VIDEO,
    CreativeType.SHORT_VIDEO,
    CreativeType.REEL,
    CreativeType.STORY,
  ],

  INTERACTIVE: [CreativeType.HTML5],

  AUDIO: [CreativeType.AUDIO],

  FILES: [CreativeType.DOCUMENT, CreativeType.SOURCE_FILE],
};

/**
 * =========================================================
 * GROUPED OPTIONS
 * =========================================================
 */
export const CREATIVE_TYPE_GROUPED_OPTIONS = Object.entries(
  CREATIVE_TYPE_GROUPS,
).map(([group, values]) => ({
  label: formatLabel(group),
  options: values.map((value) => ({
    value,
    label: formatLabel(value),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS (IF NEEDED)
 * =========================================================
 */
export const CREATIVE_TYPE_OPTIONS = Object.values(CreativeType).map(
  (value) => ({
    value,
    label: formatLabel(value),
  }),
);

/**
 * =========================================================
 * HELPERS
 * =========================================================
 */
export const getCreativeTypeLabel = (type?: CreativeType | string) =>
  formatLabel(type);
