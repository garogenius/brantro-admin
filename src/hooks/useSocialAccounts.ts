"use client";

import { useCallback, useState } from "react";
import { SocialAccountAPI } from "@/lib/api/social-account.api";
import { Filter } from "@/types/filter.model";
import { SocialAccount } from "@/types/social-account.model";

export default function useSocialAccounts() {
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(undefined);
  const limit = 20;

  const getSocialAccounts = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await SocialAccountAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await SocialAccountAPI.list({ page: currentPage, size: limit, filter });

      if (response?.success) {
        setSocialAccounts((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  return {
    getSocialAccounts,
    socialAccounts,
    loading,
    fetching,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
  };
}



