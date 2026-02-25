import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const CampaignOrderAPI = {
    getByAdSlot: async (adSlotId: number, params?: { page?: number; size?: number; filter?: Filter }): Promise<ApiResponse> => {
        const res = await api.get(`/campaign-orders/ad-slot/${adSlotId}`, { params });
        return res.data;
    },
};
