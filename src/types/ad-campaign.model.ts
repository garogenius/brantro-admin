import { UserModel } from "./user.model";
import { AdSlotModel } from "./ad-slot.model";

export interface AdCampaignPlacement {
    id: number;
    advertiserId: number;
    campaignId: number;
    adSlotId: number;
    amount: string | number;
    status: string;
    description?: string;
    adSlot?: AdSlotModel;
    attachments?: any[];
    createdAt: string;
    updatedAt: string;
}

export interface ChargeBreakdown {
    subtotal: number;
    vatAmount: number;
    serviceCharge: number;
    totalPayable: number;
    platformFee: number;
    sellerNetAmount: number;
}

export interface AdCampaignModel {
    id: number;
    advertiserId: number;
    method: string;
    currency: string;
    amount: number | string;
    paymentRef: string;
    reference: string;
    status: string;
    remark?: string;
    settled?: boolean;
    completedAt?: string | null;
    pausedAt?: string | null;
    pauseReason?: string | null;
    cancelledAt?: string | null;
    cancelReason?: string | null;
    chargeBreakdown?: ChargeBreakdown;
    createdAt: string;
    updatedAt: string;
    advertiser?: UserModel; // Payload shows full user object under 'advertiser'
    user?: UserModel; // Keeping for compatibility if used elsewhere
    placements?: AdCampaignPlacement[];
    items?: any[]; // Deprecated or mapped from placements
}
