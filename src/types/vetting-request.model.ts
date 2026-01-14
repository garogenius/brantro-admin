import { UserModel } from "./user.model";
import { VettingPlanModel } from "./vetting-plan.model";

export interface VettingDocument {
  title: string;
  fileUrl: string;
  note?: string;
}

export interface VettingRequestModel {
  id: number;
  vettingId: number;
  vetting?: VettingPlanModel | null;
  paymentMethod: string;
  currency: string;
  documents: VettingDocument[];
  remark?: string;
  status: string;
  feedback?: string;
  amount?: number;
  advertiser?: UserModel;
  createdAt?: string;
  updatedAt?: string;
}




