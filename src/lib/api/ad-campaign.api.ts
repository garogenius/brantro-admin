import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const AdCampaignAPI = {
    // Create campaign
    create: async (payload: any): Promise<ApiResponse> => {
        const res = await api.post("/ad-campaign", payload);
        return res.data;
    },

    // Cancel campaign (Advertiser)
    cancel: async (id: number): Promise<ApiResponse> => {
        const res = await api.put(`/ad-campaign/${id}/cancel`);
        return res.data;
    },

    // Pause campaign
    pause: async (id: number, payload?: { reason: string }): Promise<ApiResponse> => {
        const res = await api.put(`/ad-campaign/${id}/pause`, payload);
        return res.data;
    },

    // Resume campaign
    resume: async (id: number): Promise<ApiResponse> => {
        const res = await api.put(`/ad-campaign/${id}/resume`);
        return res.data;
    },

    // Admin Cancel campaign
    adminCancel: async (id: number, payload: { reason: string; refund: boolean }): Promise<ApiResponse> => {
        const res = await api.put(`/ad-campaign/${id}/admin-cancel`, payload);
        return res.data;
    },

    // Admin Approve campaign
    approve: async (id: number): Promise<ApiResponse> => {
        const res = await api.put(`/ad-campaign/${id}/approve`);
        return res.data;
    },

    // Admin Reject campaign
    reject: async (id: number, payload: { reason: string }): Promise<ApiResponse> => {
        const res = await api.put(`/ad-campaign/${id}/reject`, payload);
        return res.data;
    },

    // Get campaign details
    getOne: async (id: number): Promise<ApiResponse> => {
        const res = await api.get(`/ad-campaign/details/${id}`);
        return res.data;
    },

    // Advertiser - Get my campaigns
    getMine: async (params: any): Promise<ApiResponse> => {
        const res = await api.get(`/ad-campaign/mine`, { params });
        return res.data;
    },

    // Admin - Get all campaigns
    getAll: async (params: any): Promise<ApiResponse> => {
        const res = await api.get(`/ad-campaign/list`, { params });
        return res.data;
    },

    // Search campaigns
    search: async (params: any): Promise<ApiResponse> => {
        const res = await api.get(`/ad-campaign/search`, { params });
        return res.data;
    },
};
