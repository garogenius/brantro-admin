import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { UsersListResponsePayload, UserStatusUpdatePayload } from "@/types/user.model";

export const UserAPI = {
  list: async (params: { page?: number; limit?: number; filter?: any }): Promise<ApiResponse<UsersListResponsePayload>> => {
    const res = await api.get(`/user/list`, { params });
    return res.data;
  },

  search: async (params: { q: string; page?: number; size?: number; filter?: any }): Promise<ApiResponse<UsersListResponsePayload>> => {
    const res = await api.get(`/user/search`, { params });
    return res.data;
  },

  update: async (
    id: number,
    payload: Partial<Record<string, any>>
  ): Promise<ApiResponse> => {
    const res = await api.put(`/user/${id}`, payload);
    return res.data;
  },

  updateStatus: async (
    id: number,
    payload: UserStatusUpdatePayload
  ): Promise<ApiResponse> => {
    const res = await api.put(`/user/status-change/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/user/${id}`);
    return res.data;
  },

  detail: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/user/detail`, { params: { id } });
    return res.data;
  },
};
