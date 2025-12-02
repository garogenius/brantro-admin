import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { AnnouncementSchemaType } from "@/lib/validators/announcement.schema";

export const AnnouncementAPI = {
  create: async (payload: AnnouncementSchemaType): Promise<ApiResponse> => {
    const res = await api.post("/announcement", payload);
    return res.data;
  },

  update: async (id: number, payload: Partial<AnnouncementSchemaType>): Promise<ApiResponse> => {
    const res = await api.put(`/announcement/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/announcement/${id}`);
    return res.data;
  },

  list: async (params: { page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get("/announcement/list", { params });
    return res.data;
  },

  search: async (params: { page?: number; size?: number; q?: string }): Promise<ApiResponse> => {
    const res = await api.get("/announcement/s", { params });
    return res.data;
  },
};
