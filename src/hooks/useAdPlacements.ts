"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { AdPlacementAPI } from "@/lib/api/ad-placement.api";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";
import { AdPlacementModel } from "@/types/ad-placement.model";

export default function useAdPlacements(initialFilter?: Filter) {
  const [adPlacements, setAdPlacements] = useState<AdPlacementModel[]>([]);
  const [adPlacement, setAdPlacement] = useState<AdPlacementModel | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<any>({
    defaultValues: {
      adSlotId: 0,
      partnerId: 0,
      partnerType: "",
      scheduledDate: "",
      amount: 0,
      description: "",
      attachements: [],
    },
  });

  const getAdPlacements = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await AdPlacementAPI.search({ q: search, page: currentPage, size: limit, ...filter })
        : filter?.campaignOrderId
          ? await AdPlacementAPI.getByCampaignOrder(filter.campaignOrderId, { page: currentPage, size: limit, ...filter })
          : await AdPlacementAPI.list({ page: currentPage, size: limit, ...filter });

      if (response?.success) {
        setAdPlacements((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const getAdPlacementById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await AdPlacementAPI.getOne(id);
      if (response?.success) setAdPlacement(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const addAdPlacement = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      const res = await AdPlacementAPI.create(values);
      if (res.success) {
        toast.success("Ad Placement created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(res.message || "Unable to create ad placement");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const acceptPlacement = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const res = await AdPlacementAPI.accept(id);
      if (res.success) {
        toast.success("Ad Placement accepted!");
        await getAdPlacements();
      } else {
        toast.error(res.message || "Unable to accept placement");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getAdPlacements]);

  const rejectPlacement = useCallback(async (id: number, reason: string) => {
    try {
      setLoading(true);
      const res = await AdPlacementAPI.reject(id, reason);
      if (res.success) {
        toast.success("Ad Placement rejected!");
        await getAdPlacements();
      } else {
        toast.error(res.message || "Unable to reject placement");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getAdPlacements]);

  const completePlacement = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const res = await AdPlacementAPI.complete(id);
      if (res.success) {
        toast.success("Ad Placement completed!");
        await getAdPlacements();
      } else {
        toast.error(res.message || "Unable to complete placement");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getAdPlacements]);

  return {
    control,
    reset,
    setValue,
    getValues,
    addAdPlacement,
    getAdPlacements,
    getAdPlacementById,
    acceptPlacement,
    rejectPlacement,
    completePlacement,
    adPlacements,
    adPlacement,
    setAdPlacement,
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
  };
}
