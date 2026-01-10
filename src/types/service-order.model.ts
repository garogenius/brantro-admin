import { UserModel } from "./user.model";
import { Service } from "./service.model";

export interface ServiceOrderRequirement {
  title: string;
  value?: string;
  fileUrl?: string;
}

export interface ServiceOrderModel {
  id: number;
  buyerId: number;
  creatorId?: number;
  serviceIds: number[];
  method: string;
  currency: string;
  amount: number;
  paymentRef: string;
  remark?: string;
  status: string;
  requirements?: ServiceOrderRequirement[];
  requirementsNote?: string;
  submittedFileUrl?: string;
  creatorFeedback?: string;
  advertiserFeedback?: string;
  createdAt: string;
  updatedAt: string;
  buyer?: UserModel;
  creator?: UserModel;
  services?: Service[];
}









