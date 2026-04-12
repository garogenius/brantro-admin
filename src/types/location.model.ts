export interface LocationModel {
  id: number;
  title: string;
  type: "BILLBOARD" | "SCREEN" | "WALL" | "VEHICLE";
  categoryId: number;
  class?: string;
  coverageAreas?: string[];
  estimatedReach?: number[] | number;
  // gallery?: string[];
  // videoClip?: string;
  description?: string;
  features?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  latitude?: number | null;
  longitude?: number | null;
  thumbnail?: string | null;
  rate?: number | null;
  rateUnit?:
    | "SECOND"
    | "MINUTE"
    | "HOUR"
    | "DAY"
    | "WEEK"
    | "MONTH"
    | "QUARTER"
    | "HALF_YEAR"
    | "YEAR";
  totalSlots?: number;
  totalAdSlots?: number;
  bookedSlots?: number;
  availableSlots?: Record<string, any>;
  status?: string;
  ownerId?: number;
  createdAt?: string;
  updatedAt?: string;
  owner?: any;
  category?: any;
  videoClip?: string | null;
  gallery?: string[] | null;
  specifications?: string | null;
  // baseRateAmount?: number;
}

export const NIGERIA_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
  "FCT",
];
