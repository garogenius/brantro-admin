import { UserModel } from "./user.model";
import { AdSlotModel } from "./ad-slot.model";

export interface AdPlacementModel {
  id: number;
  advertiserId: number;
  adSlotId: number;
  scheduledDate: string;
  startDate?: string;
  endDate?: string;
  amount: string;
  status: string;
  description?: string;
  attachments?: any;
  updateHistory?: any[];
  createdById: number;
  createdAt: string;
  updatedAt: string;
  advertiser?: UserModel;
  adSlot?: AdSlotModel;
}
