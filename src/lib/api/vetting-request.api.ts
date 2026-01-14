import api from "./axios";
import { ApiResponse } from "@/types/api-response";

interface VettingRequestListParams {
  page?: number;
  size?: number;
  filter?: Record<string, any>;
  q?: string;
}

export const VettingRequestAPI = {
  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post("/vetting-request", payload);
    return res.data;
  },

  update: async (id: number, payload: any): Promise<ApiResponse> => {
    const res = await api.put(`/vetting-request/${id}`, payload);
    return res.data;
  },

  list: async (params: VettingRequestListParams): Promise<ApiResponse> => {
    const res = await api.get("/vetting-request/list", { params });
    return res.data;
  },

  mine: async (params: VettingRequestListParams): Promise<ApiResponse> => {
    const res = await api.get("/vetting-request/mine", { params });
    return res.data;
  },
};




