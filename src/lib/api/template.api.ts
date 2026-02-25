import api from "./axios";
import { TemplateSchemaType } from "../validators/template.schema";
import { Filter } from "@/types/filter.model";
import { ApiResponse } from "@/types/api-response";

export const TemplateAPI = {
  create: async (payload: TemplateSchemaType): Promise<ApiResponse> => {
    const res = await api.post("/template", payload);
    return res.data;
  },

  update: async (
    id: number,
    payload: Partial<TemplateSchemaType>
  ): Promise<ApiResponse> => {
    const res = await api.put(`/template/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/template/${id}`);
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/template/details/${id}`);
    return res.data;
  },

  getByUser: async (userId: number, params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/user/${userId}/templates`, { params });
    return res.data;
  },

  listByUserId: async (params: {
    userId: number;
    page?: number;
    limit?: number;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/template/list/${params.userId}`, { params });
    return res.data;
  },

  searchByUserId: async (params: {
    userId: number;
    page?: number;
    limit?: number;
    search?: string;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get(`/template/search/${params.userId}`, { params });
    return res.data;
  },

  list: async (params: {
    page?: number;
    limit?: number;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get("/template/list", { params });
    return res.data;
  },

  search: async (params: {
    page?: number;
    limit?: number;
    search?: string;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const res = await api.get("/template/search", { params });
    return res.data;
  },
};
