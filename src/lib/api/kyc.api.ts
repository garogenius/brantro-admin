import api from "./axios";
import { ApiResponse } from "@/types/api-response";

export const KycAPI = {
  initiate: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post("/kyc/initiate", payload);
    return res.data;
  },

  verifyOtp: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post("/kyc/verify-otp", payload);
    return res.data;
  },

  submitFace: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post("/kyc/face", payload);
    return res.data;
  },

  status: async (): Promise<ApiResponse> => {
    const res = await api.get("/kyc/status");
    return res.data;
  },

  adminStats: async (): Promise<ApiResponse> => {
    const res = await api.get("/admin/kyc/stats");
    return res.data;
  },

  adminList: async (params: { page?: number; size?: number; q?: string; filter?: any }): Promise<ApiResponse> => {
    const res = await api.get("/admin/kyc/list", { params });
    return res.data;
  },

  adminOverride: async (id: number, payload: any): Promise<ApiResponse> => {
    const res = await api.put(`/admin/kyc/${id}/override`, payload);
    return res.data;
  },
};



