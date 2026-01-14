import api from "./axios";
import { ApiResponse } from "@/types/api-response";

interface VettingListParams {
  page?: number;
  size?: number;
  filter?: Record<string, any>;
  q?: string;
}

export const VettingPlanAPI = {
  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post("/vetting", payload);
    return res.data;
  },

  update: async (id: number, payload: any): Promise<ApiResponse> => {
    const res = await api.put(`/vetting/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/vetting/${id}`);
    return res.data;
  },

  details: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/vetting/details/${id}`);
    return res.data;
  },

  list: async (params: VettingListParams): Promise<ApiResponse> => {
    const res = await api.get("/vetting/list", { params });
    return res.data;
  },

  search: async (params: VettingListParams): Promise<ApiResponse> => {
    const res = await api.get("/vetting/search", { params });
    return res.data;
  },
};




