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

  // Withdrawal Requests
  createWithdrawalRequest: async (data: { amount: number; withdrawalAccountId: number }): Promise<ApiResponse> => {
    const res = await api.post(`/wallet/withdrawal-request`, data);
    return res.data;
  },

  markWithdrawalAsPaid: async (id: number, data: { paymentReference: string }): Promise<ApiResponse> => {
    const res = await api.put(`/wallet/withdrawal-request/${id}/paid`, data);
    return res.data;
  },

  getWithdrawalRequest: async (id: number): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/withdrawal-request/details/${id}`);
    return res.data;
  },

  listWithdrawalRequests: async (params: { page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/withdrawal-request/list`, { params });
    return res.data;
  },

  searchWithdrawalRequests: async (params: { q?: string; page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/withdrawal-request/search`, { params });
    return res.data;
  },

  // Withdrawal Accounts
  listWithdrawalAccounts: async (params?: { page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/withdrawal-account/list`, { params });
    return res.data;
  },

  createWithdrawalAccount: async (data: { bankName: string; accountNumber: string; accountName: string; isDefault?: boolean }): Promise<ApiResponse> => {
    const res = await api.post(`/wallet/withdrawal-account`, data);
    return res.data;
  },

  updateWithdrawalAccount: async (id: number, data: any): Promise<ApiResponse> => {
    const res = await api.put(`/wallet/withdrawal-account/${id}`, data);
    return res.data;
  },

  makeWithdrawalAccountDefault: async (id: number): Promise<ApiResponse> => {
    const res = await api.patch(`/wallet/withdrawal-account/${id}/default`);
    return res.data;
  },

  reviewWithdrawalAccount: async (id: number, data: { status: string; remark: string }): Promise<ApiResponse> => {
    const res = await api.put(`/wallet/withdrawal-account/${id}/review`, data);
    return res.data;
  },

  deactivateWithdrawalAccount: async (id: number): Promise<ApiResponse> => {
    const res = await api.delete(`/wallet/withdrawal-account/${id}`);
    return res.data;
  },

  searchWithdrawalAccounts: async (params: { q?: string; page?: number; size?: number }): Promise<ApiResponse> => {
    const res = await api.get(`/wallet/withdrawal-account/search`, { params });
    return res.data;
  },
};
