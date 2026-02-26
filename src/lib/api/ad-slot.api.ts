import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const AdSlotAPI = {
  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post(`/adslots`, payload);
    return res.data;
  },

  list: async (params: any): Promise<ApiResponse> => {
    const res = await api.get(`/adslots/list`, { params });
    return res.data;
  },

  getByUser: async (userId: number, params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/adslots/list`, { params: { ...params, userId } });
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/adslots/details/${id}`);
    return res.data;
  },

  search: async (params: any): Promise<ApiResponse> => {
    const res = await api.get(`/adslots/search`, { params });
    return res.data;
  },

  update: async (id: number, payload: any): Promise<ApiResponse> => {
    const res = await api.put(`/adslots/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/adslots/${id}`);
    return res.data;
  },
};