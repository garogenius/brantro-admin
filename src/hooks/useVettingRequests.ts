"use client";

import { useCallback, useState } from "react";
import { VettingRequestAPI } from "@/lib/api/vetting-request.api";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";
import { VettingRequestModel } from "@/types/vetting-request.model";

const DEFAULT_LIMIT = 20;

export default function useVettingRequests() {
  const [vettingRequests, setVettingRequests] = useState<VettingRequestModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(undefined);

  const buildParams = () => ({
    page: currentPage,
    size: DEFAULT_LIMIT,
    q: search,
    filter,
  });

  const fetchAdminRequests = useCallback(async () => {
    try {
      setFetching(true);
      const params = buildParams();
      const response = search
        ? await VettingRequestAPI.list(params)
        : await VettingRequestAPI.list(params);
      if (response?.success) {
        const payload = response.payload as any;
        setVettingRequests(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
      }
    } catch (error: any) {
      console.error("Fetch admin vetting requests error:", error.message);
      toast.error(error.message || "Unable to load vetting requests");
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const fetchAdvertiserRequests = useCallback(async () => {
    try {
      setFetching(true);
      const params = buildParams();
      const response = await VettingRequestAPI.mine(params);
      if (response?.success) {
        const payload = response.payload as any;
        setVettingRequests(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
      }
    } catch (error: any) {
      console.error("Fetch advertiser requests error:", error.message);
      toast.error(error.message || "Unable to load your vetting requests");
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const createRequest = useCallback(async (values: any) => {
    try {
      setLoading(true);
      const response = await VettingRequestAPI.create(values);
      if (response.success) {
        toast.success("Vetting request created");
        setSuccess(true);
      } else {
        toast.error(response.message || "Unable to create request");
      }
      return response.success;
    } catch (error: any) {
      toast.error(error.message || "Unable to create request");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateRequest = useCallback(async (id: number, values: any) => {
    try {
      setLoading(true);
      const response = await VettingRequestAPI.update(id, values);
      if (response.success) {
        toast.success("Vetting request updated");
        setSuccess(true);
      } else {
        toast.error(response.message || "Unable to update request");
      }
      return response.success;
    } catch (error: any) {
      toast.error(error.message || "Unable to update request");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    vettingRequests,
    loading,
    fetching,
    success,
    setSuccess,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
    fetchAdminRequests,
    fetchAdvertiserRequests,
    createRequest,
    updateRequest,
  };
}




