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
  updateHistory?: Array<{
    by: number;
    date: string;
    action: string;
  }>;
  createdById: number;
  createdAt: string;
  updatedAt: string;
  advertiser?: {
    id: number;
    name: string;
    phoneNumber: string;
    emailAddress: string;
    role: string;
    avatarUrl?: string;
    country?: string;
    state?: string;
    city?: string;
    address?: string;
    isVerified: boolean;
    status: string;
  };
  adSlot?: {
    id: number;
    userId: number;
    locationId?: number;
    partnerType: string;
    platform: string;
    contentType: string;
    price: string;
    duration: string;
    maxRevisions: number;
    isActive: boolean;
    coverageArea: string;
    audienceSize: string;
    status: string;
  };
}
