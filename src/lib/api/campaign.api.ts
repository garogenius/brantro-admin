import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";
import { CampaignSchemaType } from "@/lib/validators/campaign.schema";

export const CampaignAPI = {
  create: async (payload: CampaignSchemaType): Promise<ApiResponse> => {
    const res = await api.post(`/campaign`, payload);
    return res.data;
  },

  update: async (id: number, payload: Partial<CampaignSchemaType>): Promise<ApiResponse> => {
    const res = await api.put(`/campaign/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/campaign/${id}`);
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/campaign/details/${id}`);
    return res.data;
  },

  list: async (params: { page?: number; size?: number; limit?: number; filter?: Filter }): Promise<ApiResponse> => {
    const { limit, ...rest } = params || ({} as any);
    const res = await api.get(`/campaign/list`, { params: { ...rest, size: rest.size ?? limit } });
    return res.data;
  },

  search: async (params: { q?: string; page?: number; size?: number; filter?: Filter }): Promise<ApiResponse> => {
    const res = await api.get(`/campaign/search`, { params });
    return res.data;
  },
};
