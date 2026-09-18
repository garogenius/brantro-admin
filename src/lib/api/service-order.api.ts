import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const ServiceOrderAPI = {
  // Create order
  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post("/service-order", payload);
    return res.data;
  },

  // Confirm payment
  confirmPayment: async (orderId: number): Promise<ApiResponse> => {
    const res = await api.post(`/service-order/${orderId}/confirm-payment`);
    return res.data;
  },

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
  }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/mine`, { params });
    return res.data;
  },

  // Creator - Get creator orders
  getCreatorOrders: async (params: {
    page?: number;
    size?: number;
    status?: string;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/creator`, { params });
    return res.data;
  },

  // Get order details by ID
  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/details/${id}`);
    return res.data;
  },

  // Get order by ID directly
  getById: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/${id}`);
    return res.data;
  },

  // Get orders by service
  getByService: async (serviceId: number, params?: { page?: number; size?: number; status?: string }): Promise<ApiResponse> => {
    const res = await api.get(`/service-order/list`, { params: { ...params, serviceId } });
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/requirements
  submitItemRequirements: async (
    itemId: number,
    payload: {
      description?: string;
      links?: string[];
      files?: Array<{
        id?: string;
        name?: string[];
        mimeType?: string;
        size?: number;
        url?: string;
      }>;
    } | any
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/requirements`, payload);
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/decision
  submitDecision: async (
    itemId: number,
    payload: {
      status?: any;
      startDate?: string;
      endDate?: string;
      remark?: string;
    } | any
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/decision`, payload);
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/cancel
  cancelItem: async (itemId: number, payload: any = {}): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/cancel`, payload);
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/progress
  updateProgress: async (
    itemId: number,
    payload: {
      remark?: string;
      percent?: number;
    } | any
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/progress`, payload);
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/delivery
  submitItemDelivery: async (
    itemId: number,
    payload: {
      feedback?: string;
      attachments?: Array<{
        id?: string;
        name?: string[];
        mimeType?: string;
        size?: number;
        url?: string;
      }>;
    } | any
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/delivery`, payload);
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/approve
  approveItem: async (itemId: number, payload: any = {}): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/approve`, payload);
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/reject
  rejectItem: async (itemId: number, payload: any = {}): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/reject`, payload);
    return res.data;
  },

  // PUT /api/v1/service-order/items/{itemId}/revision
  requestRevision: async (itemId: number, payload: any = {}): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${itemId}/revision`, payload);
    return res.data;
  },

  // Backward-compatible wrappers / aliases for existing codebase
  submitRequirements: async (
    idOrItemId: number,
    payload: any
  ): Promise<ApiResponse> => {
    // Check if payload is old format (has requirements array / requirementsNote) or new format
    let transformedPayload = payload;
    if (payload.requirements && Array.isArray(payload.requirements)) {
      const desc = payload.requirementsNote 
        ? `${payload.requirementsNote}\n\n${payload.requirements.map((r: any) => `${r.title}: ${r.value || ''}`).join('\n')}`
        : payload.requirements.map((r: any) => `${r.title}: ${r.value || ''}`).join('\n');
      transformedPayload = {
        description: desc || "Requirements submitted",
        links: [],
        files: payload.requirements.filter((r: any) => r.fileUrl).map((r: any, idx: number) => ({
          id: String(idx + 1),
          name: [r.title || "Requirement File"],
          mimeType: "application/octet-stream",
          size: 0,
          url: r.fileUrl,
        })),
      };
    }
    const res = await api.put(`/service-order/items/${idOrItemId}/requirements`, transformedPayload);
    return res.data;
  },

  submitDelivery: async (
    idOrItemId: number,
    payload: any
  ): Promise<ApiResponse> => {
    let transformedPayload = payload;
    if (payload.submittedFileUrl) {
      transformedPayload = {
        feedback: payload.creatorFeedback || "Delivery submitted",
        attachments: [
          {
            id: "1",
            name: ["Delivery File"],
            mimeType: "application/octet-stream",
            size: 0,
            url: payload.submittedFileUrl,
          },
        ],
      };
    }
    const res = await api.put(`/service-order/items/${idOrItemId}/delivery`, transformedPayload);
    return res.data;
  },

  completeOrder: async (
    idOrItemId: number,
    payload: any
  ): Promise<ApiResponse> => {
    const res = await api.put(`/service-order/items/${idOrItemId}/approve`, payload || {});
    return res.data;
  },
};
