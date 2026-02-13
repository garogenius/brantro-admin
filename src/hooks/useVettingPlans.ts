"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VettingPlanAPI } from "@/lib/api/vetting.api";
import { toast } from "react-toastify";
import { VettingPlanModel } from "@/types/vetting-plan.model";
import { vettingPlanSchema, VettingPlanSchemaType } from "@/lib/validators/vetting-plan.schema";
import { Filter } from "@/types/filter.model";

const DEFAULT_LIMIT = 20;

export default function useVettingPlans() {
  const [vettingPlans, setVettingPlans] = useState<VettingPlanModel[]>([]);
  const [vettingPlan, setVettingPlan] = useState<VettingPlanModel | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(undefined);

  const form = useForm<VettingPlanSchemaType>({
    resolver: zodResolver(vettingPlanSchema) as any,
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      durationHours: 0,
      note: "",
    },
  });

  const getVettingPlans = useCallback(async () => {
    try {
      setFetching(true);
      const params = {
        page: currentPage,
        size: DEFAULT_LIMIT,
        filter,
      };

      const response = search
        ? await VettingPlanAPI.search({ ...params, q: search })
        : await VettingPlanAPI.list(params);

      if (response?.success) {
        const payload = response.payload as any;
        setVettingPlans(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
      }
    } catch (error: any) {
      console.error("Fetch vetting plans error:", error.message);
      toast.error(error.message || "Unable to load vetting plans");
    } finally {
      setFetching(false);
    }
  }, [filter, search, currentPage]);

  const getVettingPlanById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await VettingPlanAPI.details(id);
      if (response?.success) {
        setVettingPlan(response.payload as VettingPlanModel);
      }
    } catch (error: any) {
      console.error("Fetch vetting plan error:", error.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const handleCreateVettingPlan = useCallback(async (values: VettingPlanSchemaType) => {
    try {
      setLoading(true);
      const response = await VettingPlanAPI.create(values);
      if (response.success) {
        toast.success("Vetting plan created");
        setSuccess(true);
        form.reset();
        return true;
      }
      toast.error(response.message || "Unable to create vetting plan");
      return false;
    } catch (error: any) {
      toast.error(error.message || "Unable to create vetting plan");
      return false;
    } finally {
      setLoading(false);
    }
  }, [form]);

  const handleUpdateVettingPlan = useCallback(async (id: number, values: VettingPlanSchemaType) => {
    try {
      setLoading(true);
      const response = await VettingPlanAPI.update(id, values);
      if (response.success) {
        toast.success("Vetting plan updated");
        setSuccess(true);
        return true;
      }
      toast.error(response.message || "Unable to update vetting plan");
      return false;
    } catch (error: any) {
      toast.error(error.message || "Unable to update vetting plan");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteVettingPlan = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await VettingPlanAPI.delete(id);
      if (response.success) {
        toast.success("Vetting plan deleted");
        setSuccess(true);
      } else {
        toast.error(response.message || "Unable to delete vetting plan");
      }
    } catch (error: any) {
      toast.error(error.message || "Unable to delete vetting plan");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    ...form,
    vettingPlans,
    vettingPlan,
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
    getVettingPlans,
    getVettingPlanById,
    handleCreateVettingPlan,
    handleUpdateVettingPlan,
    deleteVettingPlan,
  };
}

