import { UserModel } from "./user.model";

export interface KycHistoryItem {
  id: number;
  status: string;
  remark?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface KycStatusPayload {
  status: string;
  documentType?: string;
  documentNumber?: string;
  history?: KycHistoryItem[];
  rejectionReason?: string;
}

export interface AdminKycRecord {
  id: number;
  userId?: number;
  user?: UserModel;
  status: string;
  documentType?: string;
  documentNumber?: string;
  remark?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminKycStats {
  total?: number;
  verified?: number;
  pending?: number;
  rejected?: number;
}





