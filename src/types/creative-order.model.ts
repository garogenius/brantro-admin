import { UserModel } from "./user.model";
import { CreativeModel } from "./creative.model";

export interface CreativeOrderItem {
    id: number;
    reference: string;
    creative?: CreativeModel;
}

export interface ChargeBreakdown {
    subtotal: number;
    vatAmount: number;
    platformFee: number;
    totalPayable: number;
    serviceCharge: number;
    sellerNetAmount: number;
}

export interface CreativeOrderModel {
    id: number;
    userId: number;
    items: CreativeOrderItem[];
    method: string;
    currency: string;
    amount: number;
    paymentRef: string;
    groupRef?: string;
    remark?: string;
    status: string;
    chargeBreakdown?: ChargeBreakdown;
    settled?: boolean;
    completedAt?: string;
    createdAt: string;
    updatedAt: string;
    user?: UserModel;
    creator?: UserModel;
    creatives?: CreativeModel[];
}
