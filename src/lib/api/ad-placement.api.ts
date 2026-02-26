import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const AdPlacementAPI = {
  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post(`/ad-placements`, payload);
    return res.data;
  },

  list: async (params: any): Promise<ApiResponse> => {
    const res = await api.get(`/ad-placements/list`, { params });
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/ad-placements/details/${id}`);
    return res.data;
  },

  getByCampaignOrder: async (campaignOrderId: number, params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/ad-placements/list`, { params: { ...params, campaignOrderId } });
    return res.data;
  },

  accept: async (id: number): Promise<ApiResponse> => {
    const res = await api.put(`/ad-placements/${id}/accept`);
    return res.data;
  },

  reject: async (id: number, reason: string): Promise<ApiResponse> => {
    const res = await api.put(`/ad-placements/${id}/reject`, { reason });
    return res.data;
  },

  complete: async (id: number): Promise<ApiResponse> => {
    const res = await api.put(`/ad-placements/${id}/complete`);
    return res.data;
  },

  search: async (params: any): Promise<ApiResponse> => {
    const res = await api.get(`/ad-placements/search`, { params });
    return res.data;
  },
};
