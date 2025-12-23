import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const SocialAccountAPI = {
  list: async (params: {
    page?: number;
    size?: number;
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
};



