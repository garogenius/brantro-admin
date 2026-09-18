import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { NotificationCreatePayload } from "@/types/notification.model";

export const NotificationAPI = {
  create: async (payload: NotificationCreatePayload): Promise<ApiResponse> => {
    const res = await api.post("/notification", payload);
    return res.data;
  },

  list: async (params: { page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get("/notification/list", { params });
    return res.data;
  },

  updateStatus: async (id: number, status: string): Promise<ApiResponse> => {
    const res = await api.put(`/notification/${id}`, null, { params: { status } });
    return res.data;
  },

  deleteAll: async (params?: { page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.delete("/notification", { params });
    return res.data;
  },
};
