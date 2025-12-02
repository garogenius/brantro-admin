import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { ReviewTargetType } from "@/types/review.model";

export const ReviewAPI = {
  detail: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/review/details/${id}`);
    return res.data;
  },

  byTarget: async (params: { targetType: ReviewTargetType; targetId: number; page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/review/target`, { params });
    return res.data;
  },

  search: async (params: { q: string; page?: number; size?: number; targetType?: ReviewTargetType; targetId?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/review/search`, { params });
    return res.data;
  },

  analytics: async (params: { targetType: ReviewTargetType; targetId: number }): Promise<ApiResponse> => {
    const res = await api.get(`/review/analytics`, { params });
    return res.data;
  },
};
