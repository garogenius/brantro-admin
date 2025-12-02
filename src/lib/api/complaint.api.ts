import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";
import { ComplaintSchemaType } from "@/lib/validators/complaint.schema";

export const ComplaintAPI = {
  create: async (payload: ComplaintSchemaType): Promise<ApiResponse> => {
    const res = await api.post(`/complaint`, payload);
    return res.data;
  },

  update: async (id: number, payload: Partial<ComplaintSchemaType>): Promise<ApiResponse> => {
    const res = await api.put(`/complaint/${id}`, payload);
    return res.data;
  },

  changeStatus: async (id: number, payload: { status: string; statusReason?: string }): Promise<ApiResponse> => {
    const res = await api.patch(`/complaint/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/complaint/${id}`);
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/complaint/details/${id}`);
    return res.data;
  },

  list: async (params: { page?: number; size?: number; limit?: number; filter?: Filter }): Promise<ApiResponse> => {
    const { limit, ...rest } = params || ({} as any);
    const res = await api.get(`/complaint/list`, { params: { ...rest, size: rest.size ?? limit } });
    return res.data;
  },

  search: async (params: { q?: string; page?: number; size?: number; filter?: Filter }): Promise<ApiResponse> => {
    const res = await api.get(`/complaint/search`, { params });
    return res.data;
  },
};
