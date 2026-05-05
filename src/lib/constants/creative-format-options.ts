/**
 * =========================================================
 * CREATIVE FORMAT VALUES (MATCH BACKEND ENUM EXACTLY)
 * =========================================================
 */
export const CREATIVE_FORMAT_VALUES = [
  // IMAGE
  "STANDARD_IMAGE",
  "CAROUSEL",
  "BANNER",

  // VIDEO
  "STANDARD_VIDEO",
  "SHORT_VIDEO",
  "STORY",
  "REEL",

  // INTERACTIVE
  "HTML5",
  "RICH_MEDIA",

  // AUDIO
  "AUDIO",

  // DESIGN
  "STATIC_DESIGN",
  "EDITABLE_SOURCE",
] as const;

export type CreativeFormat = (typeof CREATIVE_FORMAT_VALUES)[number];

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
 * GROUPED FORMATS (FRONTEND ONLY)
 * =========================================================
 */
export const CREATIVE_FORMAT_GROUPS: Record<string, CreativeFormat[]> = {
  IMAGE: ["STANDARD_IMAGE", "CAROUSEL", "BANNER"],

  VIDEO: ["STANDARD_VIDEO", "SHORT_VIDEO", "STORY", "REEL"],

  INTERACTIVE: ["HTML5", "RICH_MEDIA"],

  AUDIO: ["AUDIO"],

  DESIGN: ["STATIC_DESIGN", "EDITABLE_SOURCE"],
};

/**
 * =========================================================
 * GROUPED OPTIONS
 * =========================================================
 */
export const CREATIVE_FORMAT_GROUPED_OPTIONS = Object.entries(
  CREATIVE_FORMAT_GROUPS,
).map(([group, values]) => ({
  label: formatLabel(group),
  options: values.map((value) => ({
    value,
    label: formatLabel(value),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS
 * =========================================================
 */
export const CREATIVE_FORMAT_OPTIONS = CREATIVE_FORMAT_VALUES.map((value) => ({
  value,
  label: formatLabel(value),
}));

/**
 * =========================================================
 * CREATIVE TYPE → FORMATS (STRING BASED)
 * =========================================================
 */
export const CREATIVE_TYPE_FORMAT_MAP: Record<string, CreativeFormat[]> = {
  IMAGE: ["STANDARD_IMAGE", "BANNER", "CAROUSEL"],

  CAROUSEL: ["CAROUSEL"],

  VIDEO: ["STANDARD_VIDEO", "SHORT_VIDEO"],

  SHORT_VIDEO: ["SHORT_VIDEO", "REEL", "STORY"],

  STORY: ["STORY"],

  ANIMATION: ["SHORT_VIDEO", "RICH_MEDIA"],

  HTML5: ["HTML5", "RICH_MEDIA"],

  AUDIO: ["AUDIO"],

  TEXT: [],

  DOCUMENT: ["STATIC_DESIGN"],

  SOURCE_FILE: ["EDITABLE_SOURCE"],

  ART: ["STANDARD_IMAGE"],
};

/**
 * =========================================================
 * HELPER: GET FORMATS BY TYPE
 * =========================================================
 */
export const getFormatsByCreativeType = (type?: string) => {
  if (!type) return CREATIVE_FORMAT_OPTIONS;

  const formats = CREATIVE_TYPE_FORMAT_MAP[type] || [];

  return formats.map((value) => ({
    value,
    label: formatLabel(value),
  }));
};

/**
 * =========================================================
 * HELPER
 * =========================================================
 */
export const getCreativeFormatLabel = (format?: string) => formatLabel(format);
