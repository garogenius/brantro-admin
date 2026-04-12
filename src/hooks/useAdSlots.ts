"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdSlotAPI } from "@/lib/api/ad-slot.api";
import { LocationAPI } from "@/lib/api/location.api";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";
import { AdSlotModel } from "@/types/ad-slot.model";
import { adSlotSchema, AdSlotSchemaType } from "@/lib/validators/ad-slot.schema";
import { FileAPI } from "@/lib/api/file.api";
import { UploadedFileResponse } from "@/types/file.model";

export default function useAdSlots(initialFilter?: Filter) {
  const [adSlots, setAdSlots] = useState<AdSlotModel[]>([]);
  const [adSlot, setAdSlot] = useState<AdSlotModel | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues, watch } = useForm<AdSlotSchemaType>({
    resolver: zodResolver(adSlotSchema) as any,
    defaultValues: {
      title: "",
      features: [],
      platforms: [],
      contentTypes: [],
      partnerType: "",
      price: 0,
      duration: "",
      maxRevisions: 1,
      coverageArea: "",
      audienceSize: "",
      timeWindow: "",
      selectedStates: [],
      selectedCities: [],
      thumbnailUrl: "",
      thumbnailFile: undefined,
      adFormat: "",
      description: "",
      contentRequirements: [],
    },
  });

  const getAdSlots = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await AdSlotAPI.search({ q: search, page: currentPage, size: limit, ...filter })
        : filter?.userId
          ? await AdSlotAPI.getByUser(filter.userId, { page: currentPage, size: limit, ...filter })
          : filter?.locationId
            ? await LocationAPI.getAdSlots(filter.locationId, { page: currentPage, size: limit, ...filter })
            : await AdSlotAPI.list({ page: currentPage, size: limit, ...filter });

      if (response?.success) {
        setAdSlots((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const getAdSlotById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await AdSlotAPI.getOne(id);
      if (response?.success) setAdSlot(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const addAdSlot = handleSubmit(async (values: AdSlotSchemaType) => {
    try {
      setLoading(true);
      if (values.thumbnailFile) {
        const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(values.thumbnailFile, {
          prefix: "adslot-thumbnail",
        });
        values.thumbnailUrl = thumbnailRes.s3Key;
      }
      delete values.thumbnailFile;

      const res = await AdSlotAPI.create(values);
      if (res.success) {
        toast.success("Ad Slot created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(res.message || "Unable to create ad slot");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateAdSlot = useCallback(async (id: number, values: AdSlotSchemaType) => {
    try {
      setLoading(true);
      if (values.thumbnailFile) {
        const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(values.thumbnailFile, {
          prefix: "adslot-thumbnail",
        });
        values.thumbnailUrl = thumbnailRes.s3Key;
      }
      delete values.thumbnailFile;

      const res = await AdSlotAPI.update(id, values);
      if (res.success) {
        toast.success("Ad Slot updated!");
        setSuccess(true);
        await getAdSlots();
      } else {
        toast.error(res.message || "Unable to update ad slot");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getAdSlots]);

  const deleteAdSlot = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const res = await AdSlotAPI.delete(id);
      if (res.success) {
        toast.success("Ad Slot deleted!");
        await getAdSlots();
      } else {
        toast.error(res.message || "Unable to delete ad slot");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getAdSlots]);

  return {
    control,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
    addAdSlot,
    updateAdSlot,
    deleteAdSlot,
    getAdSlots,
    getAdSlotById,
    adSlots,
    adSlot,
    setAdSlot,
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
