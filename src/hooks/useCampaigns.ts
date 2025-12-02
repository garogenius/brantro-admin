"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { campaignSchema, CampaignSchemaType } from "@/lib/validators/campaign.schema";
import { CampaignAPI } from "@/lib/api/campaign.api";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";
import { CampaignModel } from "@/types/campaign.model";

export default function useCampaigns() {
  const [campaigns, setCampaigns] = useState<CampaignModel[]>([]);
  const [campaign, setCampaign] = useState<CampaignModel | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(undefined);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<CampaignSchemaType | any>({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      title: "",
      objective: "",
      type: "STANDARD",
      description: "",
      rateUnit: "DAILY",
      rateAmount: 0,
      startDate: "",
      endDate: "",
      screenIds: [],
      creativeIds: [],
      advertiserId: 0,
      totalBudget: undefined,
      // helpers for comma input
      screenIdsInput: "",
      creativeIdsInput: "",
    },
  });

  const getCampaigns = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await CampaignAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await CampaignAPI.list({ page: currentPage, size: limit, filter });

      if (response?.success) {
        setCampaigns((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const getCampaignById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await CampaignAPI.getOne(id);
      if (response?.success) setCampaign(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const parseIds = (input: string): number[] => {
    return input
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((n) => Number(n))
      .filter((n) => !isNaN(n));
  };

  const addCampaign = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      if (values.screenIdsInput) values.screenIds = parseIds(values.screenIdsInput);
      if (values.creativeIdsInput) values.creativeIds = parseIds(values.creativeIdsInput);
      delete values.screenIdsInput;
      delete values.creativeIdsInput;

      const res = await CampaignAPI.create(values);
      if (res.success) {
        toast.success("Campaign created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(res.message || "Unable to create campaign");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateCampaign = handleSubmit(async (values: any) => {
    try {
      if (!campaign) return toast.error("No campaign selected");
      setLoading(true);
      if (values.screenIdsInput) values.screenIds = parseIds(values.screenIdsInput);
      if (values.creativeIdsInput) values.creativeIds = parseIds(values.creativeIdsInput);
      delete values.screenIdsInput;
      delete values.creativeIdsInput;

      const res = await CampaignAPI.update(campaign.id, values);
      if (res.success) {
        toast.success("Campaign updated!");
        setSuccess(true);
      } else {
        toast.error(res.message || "Unable to update campaign");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const deleteCampaign = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const res = await CampaignAPI.delete(id);
      if (res.success) {
        toast.success("Campaign deleted!");
        await getCampaigns();
      }
    } catch (err: any) {
      console.error("Delete error", err.message);
    } finally {
      setLoading(false);
    }
  }, [getCampaigns]);

  return {
    control,
    reset,
    setValue,
    getValues,

    addCampaign,
    updateCampaign,
    deleteCampaign,

    getCampaigns,
    getCampaignById,

    campaigns,
    campaign,
    setCampaign,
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
