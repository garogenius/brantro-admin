import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";
import { CreativeSchemaType } from "@/lib/validators/creative.schema";

export const CreativeAPI = {
  create: async (payload: CreativeSchemaType): Promise<ApiResponse> => {
    const res = await api.post("/creative", payload);
    return res.data;
  },

  update: async (id: number, payload: Partial<CreativeSchemaType>): Promise<ApiResponse> => {
    const res = await api.put(`/creative/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/creative/${id}`);
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/creative/details/${id}`);
    return res.data;
  },

  getByUser: async (userId: number, params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/creative/list`, { params: { ...params, userId } });
    return res.data;
  },

  list: async (params: { page?: number; size?: number; limit?: number; filter?: Filter }): Promise<ApiResponse> => {
    const { limit, ...rest } = params || ({} as any);
    const res = await api.get(`/creative/list`, { params: { ...rest, size: rest.size ?? limit } });
    return res.data;
  },

  search: async (params: { q: string; page?: number; size?: number; filter?: Filter }): Promise<ApiResponse> => {
    const res = await api.get(`/creative/search`, { params });
    return res.data;
  },
};
