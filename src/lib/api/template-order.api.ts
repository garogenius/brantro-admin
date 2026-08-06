import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const TemplateOrderAPI = {
    // Create order
    create: async (payload: any): Promise<ApiResponse> => {
        const res = await api.post("/template-order", payload);
        return res.data;
    },

    // Get order details
    getOne: async (id: number): Promise<ApiResponse> => {
        const res = await api.get(`/template-order/details/${id}`);
        return res.data;
    },

    // Get orders by template
    getByTemplate: async (templateId: number, params?: { page?: number; size?: number; filter?: Filter }): Promise<ApiResponse> => {
        const res = await api.get(`/template-order/list`, { params: { ...params, templateId } });
        return res.data;
    },

    // Buyer - Get my orders
    getMine: async (params: { page?: number; size?: number; [key: string]: any }): Promise<ApiResponse> => {
        const res = await api.get(`/template-order/mine`, { params });
        return res.data;
    },

    // Admin - Get all orders
    getAll: async (params: { page?: number; size?: number; [key: string]: any }): Promise<ApiResponse> => {
        const res = await api.get(`/template-order/list`, { params });
        return res.data;
    },

    // Search orders
    search: async (params: { q: string; page?: number; size?: number; [key: string]: any }): Promise<ApiResponse> => {
        const res = await api.get(`/template-order/search`, { params });
        return res.data;
    },

    // Admin - Confirm payment
    confirmPayment: async (id: number): Promise<ApiResponse> => {
        const res = await api.post(`/template-order/admin/confirm/${id}`);
        return res.data;
    },
};
