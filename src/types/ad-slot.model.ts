import { UserModel } from "./user.model";

export interface AdSlotModel {
  id: number;
  userId: number;
  locationId?: number | null;
  partnerType: string;
  title: string;
  features: string[];
  platforms: string[];
  contentTypes: string[];
  price: string;
  duration: string;
  maxRevisions: number;
  isActive: boolean;
  coverageArea: string;
  audienceSize: string;
  timeWindow: string;
  playbackMode?: string | null;
  status: string;
  createdById: number;
  createdAt?: string;
  updatedAt?: string;
  selectedStates?: string[];
  selectedCities?: string[];
  thumbnailUrl?: string | null;
  adFormat?: string;
  description?: string;
  contentRequirements?: string[];
  user?: UserModel;
}
