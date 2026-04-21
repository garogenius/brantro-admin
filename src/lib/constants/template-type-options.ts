/**
 * =========================================================
 * TEMPLATE TYPES (VALUES)
 * =========================================================
 */
export const TEMPLATE_TYPE_VALUES = [
  "PSD",
  "PDF",
  "CANVA",
  "AI",
  "OTHER",
] as const;

export type TemplateType = (typeof TEMPLATE_TYPE_VALUES)[number];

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
 * GROUPED TYPES
 * =========================================================
 */
export const TEMPLATE_TYPE_GROUPS: Record<string, TemplateType[]> = {
  DESIGN_FILES: ["PSD", "AI"],
  DOCUMENTS: ["PDF"],
  ONLINE_TOOLS: ["CANVA"],
  OTHER: ["OTHER"],
};

/**
 * =========================================================
 * GROUPED OPTIONS (BEST UX)
 * =========================================================
 */
export const TEMPLATE_TYPE_GROUPED_OPTIONS = Object.entries(
  TEMPLATE_TYPE_GROUPS,
).map(([group, values]) => ({
  label: formatLabel(group),
  options: values.map((value) => ({
    value,
    label: formatLabel(value),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS (FOR SIMPLE SELECT)
 * =========================================================
 */
export const TEMPLATE_TYPE_OPTIONS = TEMPLATE_TYPE_VALUES.map((value) => ({
  value,
  label: formatLabel(value),
}));

/**
 * =========================================================
 * HELPERS
 * =========================================================
 */
export const getTemplateTypeLabel = (type?: string) => formatLabel(type);
