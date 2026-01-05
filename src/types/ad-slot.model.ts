import { UserModel } from "./user.model";

export interface AdSlotModel {
  id: number;
  userId: number;
  locationId?: number | null;
  partnerType: string;
  platform: string;
  contentType: string;
  price: string;
  duration: string;
  maxRevisions: number;
  isActive: boolean;
  coverageArea: string;
  audienceSize: string;
  playbackMode?: string | null;
  status: string;
  createdById: number;
  createdAt?: string;
  updatedAt?: string;
  user?: UserModel;
}
