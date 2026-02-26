import api from "./axios";
import axios from "axios";
import { Filter } from "@/types/filter.model";
import { ApiResponse } from "@/types/api-response";
import { LocationSchemaType } from "../validators/location.schema";
import { NGStateAPI } from "./ngstate.api";

export const LocationAPI = {
  create: async (payload: LocationSchemaType): Promise<ApiResponse> => {
    const res = await api.post("/location", payload);
    return res.data;
  },

  update: async (
    id: number,
    payload: Partial<LocationSchemaType>
  ): Promise<ApiResponse> => {
    const res = await api.put(`/location/${id}`, payload);
    return res.data;
  },

  delete: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/location/${id}`);
    return res.data;
  },

  // screen details endpoint as provided
  getScreenById: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/screen/details/${id}`);
    return res.data;
  },

  // Get Ad Slots by Location
  getAdSlots: async (locationId: number, params?: any): Promise<ApiResponse> => {
    const res = await api.get(`/adslots/list`, { params: { ...params, locationId } });
    return res.data;
  },


  getOne: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/location/details/${id}`);
    return res.data;
  },

  list: async (params: any): Promise<ApiResponse> => {
    const res = await api.get("/location/list", { params });
    return res.data;
  },

  search: async (params: any): Promise<ApiResponse> => {
    const res = await api.get("/location/search", { params });
    return res.data;
  },

  // Delegated helpers
  listCountries: async (): Promise<{ label: string; value: string }[]> => {
    return NGStateAPI.listCountries();
  },

  listStates: async (country: string): Promise<{ label: string; value: string }[]> => {
    return NGStateAPI.listStates(country);
  },

  listCities: async (country: string, state: string): Promise<{ label: string; value: string }[]> => {
    return NGStateAPI.listCities(country, state);
  },
};
