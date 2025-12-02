import api from "./axios";
import { ApiResponse } from "@/types/api-response";
import { FaqSchemaType } from "@/lib/validators/faq.schema";

export const FaqAPI = {
  create: async (payload: FaqSchemaType): Promise<ApiResponse> => {
    const res = await api.post("/faq", payload);
    return res.data;
  },

  update: async (
    id: number,
    payload: Partial<FaqSchemaType>
  ): Promise<ApiResponse> => {
    const res = await api.put(`/faq/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/faq/${id}`);
    return res.data;
  },

  list: async (params: { page?: number; limit?: number }): Promise<ApiResponse> => {
    const res = await api.get("/faq/list", { params });
    return res.data;
  },

  search: async (params: { q?: string; page?: number; limit?: number }): Promise<ApiResponse> => {
    const res = await api.get("/faq/search", { params });
    return res.data;
  },
};
