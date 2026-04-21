export interface ContentRequirement {
  label: string;
  type: 'TEXT' | 'FILE' | 'SELECT' | 'DATE' | 'NUMBER';
  required: boolean;
}

export const AD_SLOT_REQUIREMENTS: Record<string, string[]> = {
  INFLUENCER: [
    "Brand name and overview",
    "Campaign objective (awareness / sales / traffic)",
    "Caption text or key message",
    "Hashtags to include",
    "Brand handles to tag",
    "Product images or videos (optional)",
    "Call-to-action (CTA)",
    "Landing page or link",
    "Content tone (funny, serious, luxury, etc.)",
    "Do’s and Don’ts",
    "Posting schedule or deadline"
  ],
  ARTIST: [
    "Brand brief",
    "Type of collaboration (song, skit, appearance)",
    "Script or key talking points",
    "Brand/product to feature",
    "Duration of mention or appearance",
    "Usage rights (where content will be used)",
    "Dress code or styling guide",
    "Event details (if physical)",
    "Delivery timeline",
    "Approval process before publishing"
  ],
  RADIO_STATION: [
    "Audio script or ad copy",
    "Brand name and message",
    "Duration of ad (e.g., 30s, 60s)",
    "Voice preference (male/female/celebrity)",
    "Jingle file (optional)",
    "Broadcast schedule (time slots)",
    "Target audience",
    "Frequency (number of plays)",
    "CTA (phone, website, promo code)",
    "Start and end date"
  ],
  TV_STATION: [
    "Video ad file (MP4, HD)",
    "Ad duration (15s, 30s, 60s)",
    "Script or storyboard",
    "Brand guidelines",
    "Broadcast schedule",
    "Target audience",
    "Frequency",
    "Program placement preference",
    "CTA details",
    "Approval before airing"
  ],
  BILLBOARD: [
    "Artwork design file (high resolution)",
    "Dimensions/specifications",
    "Brand logo",
    "Message/content text",
    "Color guidelines",
    "Installation instructions",
    "Campaign duration",
    "Location preference",
    "Lighting requirements (if any)",
    "Contact details for proof approval"
  ],
  SCREEN: [
    "Video or image content",
    "File format (MP4/JPG/PNG)",
    "Duration of display",
    "Loop frequency",
    "Screen resolution specs",
    "Brand message",
    "CTA",
    "Schedule (time of day)",
    "Start and end date"
  ],
  UGC_CREATOR: [
    "Product sample (if needed)",
    "Content style (testimonial, unboxing, etc.)",
    "Script or talking points",
    "Brand tone",
    "Video duration",
    "Platform to publish",
    "Usage rights",
    "Deadline",
    "Revision policy"
  ],
  CREATIVE_DESIGNER: [
    "Design brief",
    "Brand guidelines (logo, colors, fonts)",
    "Content text",
    "Reference samples",
    "Dimensions/specs",
    "File format required",
    "Deadline",
    "Number of revisions",
    "Target audience"
  ],
  EVENT_VENUE: [
    "Brand assets (logo, banners)",
    "Booth size requirements",
    "Activation plan",
    "Staff requirements",
    "Event schedule",
    "Power/equipment needs",
    "Product display materials",
    "Security/access requirements"
  ],
  WALL: [
    "Artwork design file (high resolution)",
    "Dimensions/specifications",
    "Brand logo",
    "Message/content text",
    "Color guidelines",
    "Installation instructions",
    "Campaign duration"
  ],
  VEHICLE: [
    "Artwork design file (high resolution)",
    "Vehicle specific dimensions/templates",
    "Brand logo",
    "Message/content text",
    "Color guidelines",
    "Installation instructions",
    "Campaign duration",
    "Target routes/zones",
    "Wrap type (Full/Partial)",
    "Contact details for proof approval"
  ]
};

// Map based on the recommended structure
export const AD_SLOT_REQUIREMENTS_STRUCTURED: Record<string, ContentRequirement[]> = {
  INFLUENCER: [
    { label: "Brand Name", type: "TEXT", required: true },
    { label: "Campaign Objective", type: "TEXT", required: true },
    { label: "Caption/Key Message", type: "TEXT", required: true },
    { label: "Handles to Tag", type: "TEXT", required: false },
    { label: "Media File", type: "FILE", required: false },
    { label: "Post Date/Deadline", type: "DATE", required: true }
  ],
  // ... can be expanded later if needed, but for now we might stick to what UI supports
};
