import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const ServiceOrderAPI = {
  // Admin - Get all orders
  getAll: async (params: {
    page?: number;
    size?: number;
    status?: string;
    serviceId?: number;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/list`, { params });
    return res.data;
  },

  // Search orders
  search: async (params: {
    q?: string;
    page?: number;
    size?: number;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/search`, { params });
    return res.data;
  },

  // Buyer - Get my orders
  getMine: async (params: {
    page?: number;
    size?: number;
    status?: string;
    serviceId?: number;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/mine`, { params });
    return res.data;
  },

  // Creator - Get creator orders
  getCreatorOrders: async (params: {
    page?: number;
    size?: number;
    status?: string;
    serviceId?: number;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/creator`, { params });
    return res.data;
  },

  // Get order by ID
  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/details/${id}`);
    return res.data;
  },

  // Get orders by service
  getByService: async (serviceId: number, params?: { page?: number; size?: number; status?: string }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/list`, { params: { ...params, serviceId } });
    return res.data;
  },

  // Submit Requirements (Buyer)
  submitRequirements: async (
    id: number,
    payload: {
      requirements: Array<{ title: string; value?: string; fileUrl?: string }>;
      requirementsNote?: string;
    }
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/${id}`, payload);
    return res.data;
  },

  // Submit Delivery (Creator)
  submitDelivery: async (
    id: number,
    payload: {
      status: "SUBMITTED";
      submittedFileUrl: string;
      creatorFeedback?: string;
    }
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/${id}`, payload);
    return res.data;
  },

  // Approve & Complete Order (Buyer)
  completeOrder: async (
    id: number,
    payload: {
      status: "COMPLETED";
      advertiserFeedback?: string;
    }
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/${id}`, payload);
    return res.data;
  },
};







