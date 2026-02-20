import api from "./axios";
import { ApiResponse } from "@/types/api-response";

export const CampaignProofAPI = {
  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post(`/campaignproofs`, payload);
    return res.data;
  },

  list: async (bookingId: number): Promise<ApiResponse> => {
    const res = await api.get(`/campaignproofs/booking/${bookingId}`);
    return res.data;
  },

  listAll: async (params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/campaignproofs`, { params });
    return res.data;
  },

  updateStatus: async (id: number, payload: { status: string }): Promise<ApiResponse> => {
    const res = await api.patch(`/campaignproofs/${id}/status`, payload);
    return res.data;
  },
};
