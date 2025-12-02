import api from "../../../../../lib/api/axios";
import { ServiceSchemaType } from "@/lib/validators/service.schema";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const ServiceAPI = {
  create: async (payload: ServiceSchemaType): Promise<ApiResponse> => {
    const res = await api.post("/service/", payload);
    return res.data;
  },

  update: async (
    id: number,
    payload: Partial<ServiceSchemaType>
  ): Promise<ApiResponse> => {
    const res = await api.put(`/api/v1/service/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/service/${id}`);
    return res.data;
  },

  list: async (params: { page?: number; limit?: number; filter?: Filter }): Promise<ApiResponse> => {
    const res = await api.get(`/api/v1/service/list`, { params });
    return res.data;
  },

  search: async (params: {
    page?: number;
    size?: number;
    q?: string;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/service/search`, { params });
    return res.data;
  },
};
