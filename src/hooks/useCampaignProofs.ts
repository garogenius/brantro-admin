"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { CampaignProofAPI } from "@/lib/api/campaign-proof.api";
import { toast } from "react-toastify";
import { CampaignProofModel } from "@/types/campaign-proof.model";

export default function useCampaignProofs() {
  const [proofs, setProofs] = useState<CampaignProofModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);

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
      const response = await CampaignProofAPI.listAll();
      if (response?.success) {
        setProofs(response.payload as any);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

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
      // Convert bookingId from string to number for API
      const payload = {
        ...values,
        bookingId: parseInt(values.bookingId, 10)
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
    getAllProofs,
    getProofsByBooking,
    updateProofStatus,
    proofs,
    setProofs,
    loading,
    fetching,
    success,
    setSuccess,
  };
}

