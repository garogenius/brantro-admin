import { ServiceType } from "@/types/enums/service-type.enum";

/**
 * =========================================================
 * FORMAT LABEL HELPER
 * =========================================================
 */
const formatLabel = (value?: string) => {
  if (!value) return "";
  return value.toUpperCase();
};

/**
 * =========================================================
 * DELIVERY FORMAT ENUM (OPTIONAL BUT RECOMMENDED)
 * =========================================================
 */
export enum DeliveryFormat {
  // VIDEO
  MP4 = "MP4",
  MOV = "MOV",
  AVI = "AVI",

  // IMAGE
  PNG = "PNG",
  JPG = "JPG",
  JPEG = "JPEG",
  SVG = "SVG",

  // DESIGN
  PDF = "PDF",
  AI = "AI",
  PSD = "PSD",
  FIGMA = "FIGMA",

  // AUDIO
  MP3 = "MP3",
  WAV = "WAV",
}

/**
 * =========================================================
 * GROUPED DELIVERY FORMATS
 * =========================================================
 */
export const DELIVERY_FORMAT_GROUPS = {
  VIDEO: [DeliveryFormat.MP4, DeliveryFormat.MOV, DeliveryFormat.AVI],

  IMAGE: [
    DeliveryFormat.PNG,
    DeliveryFormat.JPG,
    DeliveryFormat.JPEG,
    DeliveryFormat.SVG,
  ],

  DESIGN: [
    DeliveryFormat.PDF,
    DeliveryFormat.AI,
    DeliveryFormat.PSD,
    DeliveryFormat.FIGMA,
  ],

  AUDIO: [DeliveryFormat.MP3, DeliveryFormat.WAV],
};

/**
 * =========================================================
 * GROUPED OPTIONS (FOR UI)
 * =========================================================
 */
export const DELIVERY_FORMAT_GROUPED_OPTIONS = Object.entries(
  DELIVERY_FORMAT_GROUPS,
).map(([group, formats]) => ({
  label: group,
  options: formats.map((format) => ({
    value: format,
    label: formatLabel(format),
  })),
}));

/**
 * =========================================================
 * FLAT OPTIONS (IF NEEDED)
 * =========================================================
 */
export const DELIVERY_FORMAT_OPTIONS = Object.values(DeliveryFormat).map(
  (value) => ({
    value,
    label: formatLabel(value),
  }),
);

/**
 * =========================================================
 * SERVICE TYPE → ALLOWED FORMATS (SMART FILTERING)
 * =========================================================
 */
export const SERVICE_FORMAT_MAP: Record<ServiceType, DeliveryFormat[]> = {
  // DESIGN
  [ServiceType.LOGO_DESIGN]: [
    DeliveryFormat.PNG,
    DeliveryFormat.JPG,
    DeliveryFormat.SVG,
    DeliveryFormat.AI,
    DeliveryFormat.PDF,
  ],

  [ServiceType.BRAND_IDENTITY]: [
    DeliveryFormat.PNG,
    DeliveryFormat.JPG,
    DeliveryFormat.AI,
    DeliveryFormat.PDF,
  ],

  [ServiceType.FLYER_DESIGN]: [
    DeliveryFormat.PNG,
    DeliveryFormat.JPG,
    DeliveryFormat.PDF,
    DeliveryFormat.PSD,
  ],

  // VIDEO
  [ServiceType.VIDEO_AD]: [DeliveryFormat.MP4, DeliveryFormat.MOV],

  [ServiceType.VIDEO_EDITING]: [DeliveryFormat.MP4, DeliveryFormat.MOV],

  [ServiceType.SHORT_FORM_VIDEO]: [DeliveryFormat.MP4],

  // AUDIO
  [ServiceType.VOICE_OVER]: [DeliveryFormat.MP3, DeliveryFormat.WAV],

  [ServiceType.AUDIO_AD]: [DeliveryFormat.MP3, DeliveryFormat.WAV],

  // DEFAULT FALLBACK (important)
  [ServiceType.CAPTION_WRITING]: [DeliveryFormat.PDF],
} as any;

/**
 * =========================================================
 * HELPER: GET FORMATS BY SERVICE TYPE
 * =========================================================
 */
export const getFormatsByServiceType = (type?: ServiceType) => {
  if (!type) return DELIVERY_FORMAT_OPTIONS;

  const formats = SERVICE_FORMAT_MAP[type];

  if (!formats) return DELIVERY_FORMAT_OPTIONS;

  return formats.map((format) => ({
    value: format,
    label: formatLabel(format),
  }));
};
