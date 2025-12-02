import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { LikeTargetType } from "@/types/like.model";

export const LikeAPI = {
  analytics: async (params: { targetType: LikeTargetType; targetId: number }): Promise<ApiResponse<{ count: number }>> => {
    const res = await api.get(`/like/analytics`, { params });
    return res.data;
  },

  userStats: async (): Promise<ApiResponse<any>> => {
    const res = await api.get(`/like/user/stats`);
    return res.data;
  },

  likesByTarget: async (params: { targetType: LikeTargetType; targetId: number; page?: number; size?: number }): Promise<ApiResponse<any>> => {
    const res = await api.get(`/like/target`, { params });
    return res.data;
  },
};
