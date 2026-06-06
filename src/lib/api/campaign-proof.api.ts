import api from "./axios";
import { ApiResponse } from "@/types/api-response";

export const CampaignProofAPI = {
  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post(`/campaign-proofs`, payload);
    return res.data;
  },

  list: async (bookingId: number): Promise<ApiResponse> => {
    const res = await api.get(`/campaign-proofs/booking/${bookingId}`);
    return res.data;
  },

  listAll: async (params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/campaign-proofs`, { params });
    return res.data;
  },

  updateStatus: async (id: number, payload: { status: string }): Promise<ApiResponse> => {
    const res = await api.patch(`/campaign-proofs/${id}/status`, payload);
    return res.data;
  },
};
