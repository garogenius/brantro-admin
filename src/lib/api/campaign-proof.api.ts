import api from "./axios";
import { ApiResponse } from "@/types/api-response";

export const CampaignProofAPI = {
  create: async (payload: any): Promise<ApiResponse> => {
    // Inject placementId if not present but bookingId is
    if (!payload.placementId && payload.bookingId) {
      payload.placementId = payload.bookingId;
    }
    const res = await api.post(`/ad-proofs`, payload);
    return res.data;
  },

  list: async (placementId: number): Promise<ApiResponse> => {
    const res = await api.get(`/ad-proofs/placement/${placementId}`);
    return res.data;
  },

  listAll: async (params?: any): Promise<ApiResponse> => {
    if (params?.search || params?.q) {
      const q = params.search || params.q;
      const res = await api.get(`/ad-proofs/search`, { params: { ...params, q } });
      return res.data;
    }
    const res = await api.get(`/ad-proofs/list`, { params });
    return res.data;
  },

  updateStatus: async (id: number, payload: { status: string }): Promise<ApiResponse> => {
    const res = await api.put(`/ad-proofs/${id}/status`, payload);
    return res.data;
  },
};
