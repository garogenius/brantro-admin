import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";
import { SocialAccountSchemaType } from "@/lib/validators/social-account.schema";

export const SocialAccountAPI = {
  create: async (payload: SocialAccountSchemaType): Promise<ApiResponse> => {
    const res = await api.post("/social-account", payload);
    return res.data;
  },

  update: async (
    id: number,
    payload: Partial<SocialAccountSchemaType>
  ): Promise<ApiResponse> => {
    const res = await api.put(`/social-account/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/social-account/${id}`);
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/social-account/details/${id}`);
    return res.data;
  },

  list: async (params: {
    page?: number;
    size?: number;
    userId?: number;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/social-account/list`, { params });
    return res.data;
  },

  search: async (params: {
    q?: string;
    page?: number;
    size?: number;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/social-account/search`, { params });
    return res.data;
  },

  getByUserId: async (userId: number): Promise<ApiResponse> => {
    const res = await api.get(`/social-account/list`, { params: { userId } });
    return res.data;
  },

  getByUser: async (userId: number, params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/social-account/list`, { params: { ...params, userId } });
    return res.data;
  },

  getMine: async (params?: { page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/social-account/mine`, { params });
    return res.data;
  },
};






