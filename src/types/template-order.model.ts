import { UserModel } from "./user.model";
import { Template } from "./template.model";

export interface TemplateOrderItem {
    id: number;
    reference: string;
    template?: Template;
}

export interface TemplateOrderModel {
    id: number;
    userId: number;
    templates: Template[];
    method: string;
    currency: string;
    amount: number;
    paymentRef: string;
    remark?: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    user?: UserModel;
}
