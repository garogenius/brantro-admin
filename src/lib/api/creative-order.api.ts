import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const CreativeOrderAPI = {
    // Create order
    create: async (payload: any): Promise<ApiResponse> => {
        const res = await api.post("/creative-order", payload);
        return res.data;
    },

    // Get order details
    getOne: async (id: number): Promise<ApiResponse> => {
        const res = await api.get(`/creative-order/details/${id}`);
        return res.data;
    },

    // Get orders by creative
    getByCreative: async (creativeId: number, params?: { page?: number; size?: number; status?: string }): Promise<ApiResponse> => {
        const res = await api.get(`/creative-order/list`, { params: { ...params, creativeId } });
        return res.data;
    },

    // Buyer - Get my orders
    getMine: async (params: { page?: number; size?: number; status?: string; creativeId?: number }): Promise<ApiResponse> => {
        const res = await api.get(`/creative-order/mine`, { params });
        return res.data;
    },

    // Admin - Get all orders
    getAll: async (params: { page?: number; size?: number; status?: string; creativeId?: number }): Promise<ApiResponse> => {
        const res = await api.get(`/creative-order/list`, { params });
        return res.data;
    },

    // Search orders
    search: async (params: { q: string; page?: number; size?: number }): Promise<ApiResponse> => {
        const res = await api.get(`/creative-order/search`, { params });
        return res.data;
    },

    // Admin - Confirm payment
    confirmPayment: async (id: number): Promise<ApiResponse> => {
        const res = await api.post(`/creative-order/admin/confirm/${id}`);
        return res.data;
    },
};
