import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { ContactReplyPayload } from "@/types/message.model";

export const MessageAPI = {
  list: async (params: { page?: number; limit?: number }): Promise<ApiResponse> => {
    const res = await api.get("/message/list", { params });
    return res.data;
  },

  search: async (params: { q?: string; page?: number; limit?: number }): Promise<ApiResponse> => {
    const res = await api.get("/message/search", { params });
    return res.data;
  },

  reply: async (id: number, payload: ContactReplyPayload): Promise<ApiResponse> => {
    const res = await api.post(`/message/reply/${id}`, payload);
    return res.data;
  },

  create: async (payload: any): Promise<ApiResponse> => {
    const res = await api.post("/message", payload);
    return res.data;
  },

  updateStatus: async (id: number): Promise<ApiResponse> => {
    const res = await api.patch(`/message/${id}`, {});
    return res.data;
  },
};
