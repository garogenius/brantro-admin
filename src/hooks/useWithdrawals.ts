"use client";

import { useCallback, useState } from "react";
import { WalletAPI } from "@/lib/api/wallet.api";
import { WithdrawalAccountModel, WithdrawalRequestModel } from "@/types/wallet.model";
import { toast } from "react-toastify";

export default function useWithdrawals() {
  const [requests, setRequests] = useState<WithdrawalRequestModel[]>([]);
  const [request, setRequest] = useState<WithdrawalRequestModel | undefined>(undefined);
  const [accounts, setAccounts] = useState<WithdrawalAccountModel[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 20;

  // Withdrawal Requests
  const getRequests = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await WalletAPI.searchWithdrawalRequests({ q: search, page: currentPage, size: limit })
        : await WalletAPI.listWithdrawalRequests({ page: currentPage, size: limit });

      if (response?.success) {
        setRequests((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
      toast.error(err.response?.data?.message || "Failed to load withdrawal requests");
    } finally {
      setFetching(false);
    }
  }, [currentPage, search]);

  const getRequestById = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await WalletAPI.getWithdrawalRequest(id);
      if (response?.success) setRequest(response.payload as any);
      return response;
    } catch (err: any) {
      console.error("Fetch error", err.message);
      toast.error(err.response?.data?.message || "Failed to load withdrawal request details");
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsPaid = useCallback(async (id: number, paymentReference: string) => {
    try {
      setLoading(true);
      const response = await WalletAPI.markWithdrawalAsPaid(id, { paymentReference });
      if (response?.success) {
        toast.success("Withdrawal marked as paid successfully");
        if (request && request.id === id) {
          setRequest({ ...request, status: "PAID", paymentReference });
        }
      }
      return response;
    } catch (err: any) {
      console.error("Update error", err.message);
      toast.error(err.response?.data?.message || "Failed to mark withdrawal as paid");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [request]);

  const createRequest = useCallback(async (amount: number, withdrawalAccountId: number) => {
    try {
      setLoading(true);
      const response = await WalletAPI.createWithdrawalRequest({ amount, withdrawalAccountId });
      if (response?.success) {
        toast.success("Withdrawal request created successfully");
        await getRequests();
      }
      return response;
    } catch (err: any) {
      console.error("Creation error", err.message);
      toast.error(err.response?.data?.message || "Failed to create withdrawal request");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [getRequests]);

  // Withdrawal Accounts
  const searchAccounts = useCallback(async (query: string = "", page: number = 0) => {
    try {
      setFetching(true);
      const response = await WalletAPI.searchWithdrawalAccounts({ q: query, page, size: limit });
      if (response?.success) {
        setAccounts((response.payload as any)?.page || []);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
      toast.error(err.response?.data?.message || "Failed to search withdrawal accounts");
    } finally {
      setFetching(false);
    }
  }, []);

  const listAccounts = useCallback(async () => {
    try {
      setFetching(true);
      const response = await WalletAPI.listWithdrawalAccounts();
      if (response?.success) {
        setAccounts((response.payload as any)?.page || []);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
      toast.error(err.response?.data?.message || "Failed to list withdrawal accounts");
    } finally {
      setFetching(false);
    }
  }, []);

  const createAccount = useCallback(async (data: { bankName: string; accountNumber: string; accountName: string; isDefault?: boolean }) => {
    try {
      setLoading(true);
      const response = await WalletAPI.createWithdrawalAccount(data);
      if (response?.success) {
        toast.success("Withdrawal account added successfully");
        await searchAccounts(search, currentPage);
      }
      return response;
    } catch (err: any) {
      console.error("Creation error", err.message);
      toast.error(err.response?.data?.message || "Failed to add withdrawal account");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [searchAccounts, search, currentPage]);

  const updateAccount = useCallback(async (id: number, data: any) => {
    try {
      setLoading(true);
      const response = await WalletAPI.updateWithdrawalAccount(id, data);
      if (response?.success) {
        toast.success("Withdrawal account updated successfully");
      }
      return response;
    } catch (err: any) {
      console.error("Update error", err.message);
      toast.error(err.response?.data?.message || "Failed to update withdrawal account");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const makeDefault = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await WalletAPI.makeWithdrawalAccountDefault(id);
      if (response?.success) {
        toast.success("Account set as default");
      }
      return response;
    } catch (err: any) {
      console.error("Update error", err.message);
      toast.error(err.response?.data?.message || "Failed to set account as default");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const reviewAccount = useCallback(async (id: number, status: string, remark: string) => {
    try {
      setLoading(true);
      const response = await WalletAPI.reviewWithdrawalAccount(id, { status, remark });
      if (response?.success) {
        toast.success(`Account ${status.toLowerCase()} successfully`);
      }
      return response;
    } catch (err: any) {
      console.error("Review error", err.message);
      toast.error(err.response?.data?.message || "Failed to review withdrawal account");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deactivateAccount = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await WalletAPI.deactivateWithdrawalAccount(id);
      if (response?.success) {
        toast.success("Account deactivated successfully");
      }
      return response;
    } catch (err: any) {
      console.error("Delete error", err.message);
      toast.error(err.response?.data?.message || "Failed to deactivate withdrawal account");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    requests,
    request,
    setRequest,
    accounts,
    
    getRequests,
    getRequestById,
    markAsPaid,
    createRequest,
    
    searchAccounts,
    listAccounts,
    createAccount,
    updateAccount,
    makeDefault,
    reviewAccount,
    deactivateAccount,
    
    loading,
    fetching,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
  };
}
