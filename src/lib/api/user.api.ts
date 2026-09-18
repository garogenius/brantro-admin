import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { UsersListResponsePayload, UserStatusUpdatePayload } from "@/types/user.model";

export const UserAPI = {
  signup: async (payload: Record<string, any>, token?: string): Promise<ApiResponse> => {
    const config: any = {};
    if (token) {
      config.headers = { Authorization: `Bearer ${token}` };
    }
    const res = await api.post(`/user/signup`, payload, config);
    return res.data;
  },

  list: async (params: { page?: number; limit?: number; filter?: any }): Promise<ApiResponse<UsersListResponsePayload>> => {
    // Flatten filter object into query parameters
    const { filter, ...restParams } = params;
    const queryParams: Record<string, any> = {
      ...restParams,
    };

    if (filter) {
      Object.keys(filter).forEach((key) => {
        const value = filter[key];
        if (value !== undefined && value !== null && value !== '') {
          queryParams[key] = value;
        }
      });
    }

    const res = await api.get(`/user/list`, { params: queryParams });
    return res.data;
  },

  search: async (params: { q: string; page?: number; size?: number; filter?: any }): Promise<ApiResponse<UsersListResponsePayload>> => {
    // Flatten filter object into query parameters
    const { filter, ...restParams } = params;
    const queryParams: Record<string, any> = {
      ...restParams,
    };

    // Add filter properties as direct query params (exclude empty values)
    if (filter) {
      Object.keys(filter).forEach((key) => {
        const value = filter[key];
        if (value !== undefined && value !== null && value !== '') {
          queryParams[key] = value;
        }
      });
    }

    const res = await api.get(`/user/search`, { params: queryParams });
    return res.data;
  },

  me: async (): Promise<ApiResponse> => {
    const res = await api.get(`/user/me`);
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

  detail: async (id?: number): Promise<ApiResponse> => {
    const url = id !== undefined ? `/user/details/${id}` : `/user/details`;
    const headers: Record<string, string> = {};

    // If ID is provided, it's considered a public endpoint. Forces the use of default token.
    if (id !== undefined) {
      headers.Authorization = `Bearer ${process.env.NEXT_PUBLIC_API_DEFAULT_TOKEN}`;
    }

    const res = await api.get(url, { headers });
    return res.data;
  },

  assignManager: async (userId: number, payload: { managerId: number; remark: string }): Promise<ApiResponse> => {
    const res = await api.put(`/user/manager/${userId}`, payload);
    return res.data;
  },
};
