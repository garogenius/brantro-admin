import api from "./axios";
import { ApiResponse } from "@/types/api-response";

export const WalletAPI = {
  getWallet: async (userId: number): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/user/${userId}`);
    return res.data;
  },

  listTransactions: async (params: { page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/transactions/list`, { params });
    return res.data;
  },

  searchTransactions: async (params: { q?: string; page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/transactions/search`, { params });
    return res.data;
  },

  getTransaction: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/transactions/${id}`);
    return res.data;
  },

  adjustWallet: async (data: { type: string; emailAddress: string; amount: number; reason: string }): Promise<ApiResponse> => {
    const res = await api.patch(`/wallet/adjustment`, data);
    return res.data;
  },
};
