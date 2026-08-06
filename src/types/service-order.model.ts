import { UserModel } from "./user.model";
import { Service } from "./service.model";

export interface ServiceOrderRequirement {
  title: string;
  value?: string;
  fileUrl?: string;
}

export interface ServiceOrderItemFile {
  id?: string;
  name?: string[];
  mimeType?: string;
  size?: number;
  url?: string;
}

export interface ServiceOrderItemDecision {
  status?: Record<string, any> | string;
  startDate?: string;
  endDate?: string;
  remark?: string;
}

export interface ServiceOrderItemProgress {
  remark?: string;
  percent?: number;
  updatedAt?: string;
}

export interface ServiceOrderItemRequirementsData {
  description?: string;
  links?: string[];
  files?: ServiceOrderItemFile[];
}

export interface ServiceOrderItemDeliveryData {
  feedback?: string;
  attachments?: ServiceOrderItemFile[];
  submittedFileUrl?: string;
  creatorFeedback?: string;
}

export interface ServiceOrderItemModel {
  id: number;
  orderId?: number;
  serviceId?: number;
  service?: Service;
  status?: string;
  amount?: number;
  requirements?: ServiceOrderItemRequirementsData | ServiceOrderRequirement[];
  requirementsNote?: string;
  decision?: ServiceOrderItemDecision;
  startDate?: string;
  endDate?: string;
  progress?: ServiceOrderItemProgress;
  percent?: number;
  delivery?: ServiceOrderItemDeliveryData;
  submittedFileUrl?: string;
  creatorFeedback?: string;
  advertiserFeedback?: string;
  remark?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ServiceOrderModel {
  id: number;
  buyerId: number;
  creatorId?: number;
  serviceIds?: number[];
  items?: ServiceOrderItemModel[];
  method: string;
  currency: string;
  amount: number;
  paymentRef: string;
  remark?: string;
  status: string;
  deliveryTime?: number;
  deliveryTimeUnit?: string;
  requirements?: ServiceOrderRequirement[] | any;
  requirementsNote?: string;
  submittedFileUrl?: string;
  creatorFeedback?: string;
  advertiserFeedback?: string;
  createdAt: string;
  updatedAt: string;
  buyer?: UserModel;
  user?: UserModel;
  creator?: UserModel;
  services?: Service[];
}









