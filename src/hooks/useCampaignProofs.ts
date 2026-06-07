"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { CampaignProofAPI } from "@/lib/api/campaign-proof.api";
import { FileAPI } from "@/lib/api/file.api";
import { toast } from "react-toastify";
import { CampaignProofModel } from "@/types/campaign-proof.model";

export default function useCampaignProofs() {
  const [proofs, setProofs] = useState<CampaignProofModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [filter, setFilter] = useState<any>({});
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<any>({
    defaultValues: {
      bookingId: "",
      proofUrl: "",
      proofType: "",
    },
  });

  const getAllProofs = useCallback(async () => {
    try {
      setFetching(true);
      const response = await CampaignProofAPI.listAll({ page: currentPage, size: limit, ...filter });
      if (response?.success) {
        setProofs((response as any).payload?.page || response.payload || []);
        if ((response as any).payload?.totalPages) {
          setTotalPages((response as any).payload?.totalPages);
        }
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, filter]);

  const getProofsByBooking = useCallback(async (bookingId: number) => {
    try {
      setFetching(true);
      const response = await CampaignProofAPI.list(bookingId);
      if (response?.success) {
        setProofs(response.payload as any);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const uploadProof = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      
      let finalProofUrl = values.proofUrl;

      // If proofUrl is a File object, upload it first
      if (values.proofUrl instanceof File) {
        const uploaded = await FileAPI.uploadSingle(values.proofUrl, { prefix: "ad-proofs" });
        finalProofUrl = uploaded.s3Key;
      }
      
      // Convert bookingId from string to number for API
      const payload = {
        ...values,
        proofUrl: finalProofUrl,
        bookingId: parseInt(values.bookingId, 10),
        placementId: parseInt(values.bookingId, 10)
      };
      const res = await CampaignProofAPI.create(payload);
      if (res.success) {
        toast.success("Proof uploaded!");
        setSuccess(true);
        reset();
      } else {
        toast.error(res.message || "Unable to upload proof");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateProofStatus = useCallback(async (id: number, status: string) => {
    try {
      setLoading(true);
      const res = await CampaignProofAPI.updateStatus(id, { status });
      if (res.success) {
        toast.success(`Proof ${status.toLowerCase()}!`);
        setSuccess(true);
      } else {
        toast.error(res.message || "Unable to update proof status");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    control,
    reset,
    setValue,
    getValues,
    uploadProof,
    updateProofStatus,
    getAllProofs,
    getProofsByBooking,
    proofs,
    setProofs,
    loading,
    fetching,
    success,
    setSuccess,
    filter,
    setFilter,
    search,
    setSearch,
    currentPage,
    setCurrentPage,
    totalPages,
    setTotalPages,
  };
}

