"use client";

import { useCallback, useState } from "react";
import { WalletAPI } from "@/lib/api/wallet.api";
import { WalletModel, WalletTransactionModel } from "@/types/wallet.model";

export default function useWallet() {
  const [wallet, setWallet] = useState<WalletModel | undefined>(undefined);
  const [transactions, setTransactions] = useState<WalletTransactionModel[]>([]);
  const [transaction, setTransaction] = useState<WalletTransactionModel | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 20;

  const getWallet = useCallback(async (userId: number) => {
    try {
      setFetching(true);
      const response = await WalletAPI.getWallet(userId);
      if (response?.success) setWallet(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const getTransactions = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await WalletAPI.searchTransactions({ q: search, page: currentPage, size: limit })
        : await WalletAPI.listTransactions({ page: currentPage, size: limit });

      if (response?.success) {
        setTransactions((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search]);

  const getTransactionById = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await WalletAPI.getTransaction(id);
      if (response?.success) setTransaction(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const adjustWallet = useCallback(async (data: { type: string; emailAddress: string; amount: number; reason: string }) => {
    try {
      setLoading(true);
      const response = await WalletAPI.adjustWallet(data);
      return response;
    } catch (err: any) {
      console.error("Adjustment error", err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    getWallet,
    getTransactions,
    getTransactionById,
    adjustWallet,
    wallet,
    transactions,
    transaction,
    setTransaction,
    loading,
    fetching,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
  };
}
