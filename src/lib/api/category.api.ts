import api from "./axios";
import { CategorySchemaType } from "@/lib/validators/category.schema";
import { ApiResponse } from "@/types/api-response";
import { Filter } from "@/types/filter.model";

export const CategoryAPI = {
  create: async (payload: CategorySchemaType): Promise<ApiResponse> => {
    const res = await api.post("/category", payload);
    return res.data;
  },

  update: async (
    id: number,
    payload: Partial<CategorySchemaType>
  ): Promise<ApiResponse> => {
    const res = await api.put(`/category/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/category/${id}`);
    return res.data;
  },

  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/category/details/${id}`);
    return res.data;
  },

  list: async (params: {
    page?: number;
    limit?: number;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const { limit, filter, ...rest } = params || {};
    const apiParams = { ...rest, ...filter, size: limit };
    const res = await api.get("/category/list", { params: apiParams });
    return res.data;
  },

  search: async (params: {
    page?: number;
    limit?: number;
    search?: string;
    filter?: Filter;
  }): Promise<ApiResponse> => {
    const { limit, filter, ...rest } = params || {};
    const apiParams = { ...rest, ...filter, size: limit };
    const res = await api.get("/category/search", { params: apiParams });
    return res.data;
  },
};

