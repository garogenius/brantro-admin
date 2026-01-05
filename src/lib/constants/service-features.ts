import { ServiceType } from "@/types/enums/service-type.enum";

/**
 * FEATURES THAT CREATORS CAN DELIVER
 * Used when creating / editing services
 */
export const SERVICE_FEATURES: Record<ServiceType, string[]> = {
  /* ================= BRAND & DESIGN ================= */

  [ServiceType.LOGO_DESIGN]: [
    "Unique concept",
    "High-resolution files",
    "Scalable vector format",
    "Brand-aligned design",
    "Transparent background",
  ],

  [ServiceType.BRAND_IDENTITY]: [
    "Consistent brand visuals",
    "Color palette included",
    "Typography selection",
    "Logo usage examples",
  ],

  [ServiceType.BRAND_GUIDELINES]: [
    "Logo usage rules",
    "Color specifications",
    "Typography rules",
    "Brand consistency guide",
  ],

  [ServiceType.BANNER_DESIGN]: [
    "High-resolution banner",
    "Web & social sizes",
    "Brand-aligned layout",
    "Ready-to-publish format",
  ],

  [ServiceType.FLYER_DESIGN]: [
    "Print-ready design",
    "High-resolution output",
    "Clear visual hierarchy",
    "Brand colors applied",
  ],

  [ServiceType.POSTER_DESIGN]: [
    "Eye-catching layout",
    "High-resolution print format",
    "Typography-focused design",
    "Brand alignment",
  ],

  [ServiceType.UI_UX_DESIGN]: [
    "User-friendly layout",
    "Modern interface design",
    "Clean visual hierarchy",
    "Responsive design concept",
  ],

  [ServiceType.PACKAGING_DESIGN]: [
    "Product-ready packaging",
    "Print-friendly layout",
    "Brand-consistent visuals",
    "Clear product labeling",
  ],

  [ServiceType.PRINT_DESIGN]: [
    "Print-ready files",
    "High-resolution output",
    "CMYK color format",
    "Bleed & margin applied",
  ],

  [ServiceType.CAPTION_WRITING]: [
    "Engaging copy",
    "Brand voice aligned",
    "SEO optimized",
    "Call-to-action included",
  ],

  /* ================= VIDEO & MOTION ================= */

  [ServiceType.VIDEO_AD]: [
    "High-quality video edit",
    "Brand message included",
    "Engaging storytelling",
    "Optimized for ads",
  ],

  [ServiceType.VIDEO_EDITING]: [
    "Clean cuts & transitions",
    "Color correction",
    "Audio sync",
    "Professional finish",
  ],

  [ServiceType.MOTION_GRAPHICS]: [
    "Animated text & visuals",
    "Smooth transitions",
    "Brand colors applied",
    "Dynamic motion effects",
  ],

  [ServiceType.ANIMATED_AD]: [
    "Eye-catching animation",
    "Brand-aligned visuals",
    "Short-form friendly",
    "High engagement style",
  ],

  [ServiceType.SHORT_FORM_VIDEO]: [
    "Optimized for Reels/TikTok",
    "Vertical format",
    "Fast-paced editing",
    "Hook-driven opening",
  ],

  [ServiceType.LONG_FORM_VIDEO]: [
    "Structured editing",
    "Clear storytelling",
    "Professional pacing",
    "High-quality output",
  ],

  [ServiceType.EXPLAINER_VIDEO]: [
    "Clear message delivery",
    "Simple visual explanation",
    "Engaging narration",
    "Audience-friendly tone",
  ],

  /* ================= UGC & CREATOR CONTENT ================= */

  [ServiceType.UGC_VIDEO]: [
    "Authentic creator-style video",
    "Natural brand mention",
    "High engagement format",
    "Social-media ready",
  ],

  [ServiceType.UGC_PHOTO]: [
    "Lifestyle photography",
    "Natural lighting",
    "Product-focused shots",
    "Social-ready images",
  ],

  [ServiceType.PRODUCT_REVIEW]: [
    "Honest product review",
    "Clear talking points",
    "Authentic delivery",
    "Brand-safe messaging",
  ],

  [ServiceType.TESTIMONIAL_VIDEO]: [
    "Real user experience",
    "Trust-building tone",
    "Clear value highlights",
    "Natural delivery",
  ],

  [ServiceType.LIFESTYLE_CONTENT]: [
    "Real-life usage scenario",
    "Authentic storytelling",
    "Relatable visuals",
    "Audience-focused",
  ],

  [ServiceType.UNBOXING_VIDEO]: [
    "Step-by-step unboxing",
    "Product highlights",
    "Clear visuals",
    "Authentic reactions",
  ],

  /* ================= AUDIO ================= */

  [ServiceType.VOICE_OVER]: [
    "Clear voice recording",
    "Professional tone",
    "Noise-free audio",
    "Script-followed delivery",
  ],

  [ServiceType.AUDIO_AD]: [
    "Clear brand message",
    "Professional voice",
    "Broadcast-ready audio",
    "Engaging delivery",
  ],

  [ServiceType.JINGLE_PRODUCTION]: [
    "Catchy melody",
    "Brand recall focus",
    "Clear vocals",
    "Short & memorable",
  ],

  [ServiceType.SOUND_DESIGN]: [
    "Clean sound effects",
    "Balanced audio levels",
    "High-quality output",
    "Project-ready format",
  ],
};

