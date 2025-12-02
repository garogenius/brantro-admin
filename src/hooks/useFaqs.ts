"use client";

import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { Faq } from "@/types/faq.model";
import { FaqAPI } from "@/lib/api/faq.api";
import { FaqSchemaType, faqSchema } from "@/lib/validators/faq.schema";
import { getDiff } from "@/types/utils";

export default function useFaqs() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [faq, setFaq] = useState<Faq>();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const limit = 20;

  const { control, handleSubmit, reset, getValues, setValue } = useForm<FaqSchemaType>({
    resolver: zodResolver(faqSchema),
    defaultValues: { title: "", description: "" },
  });

  const getFaqs = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await FaqAPI.search({ page: currentPage, limit, q: search })
        : await FaqAPI.list({ page: currentPage, limit });

      if (response.success) {
        const payload: any = response.payload;
        if (payload?.page) {
          setFaqs(payload.page || []);
          setTotalPages(payload.totalPages || 1);
        } else if (Array.isArray(payload)) {
          setFaqs(payload);
          setTotalPages(1);
        } else {
          setFaqs([]);
        }
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search]);

  const addFaq = handleSubmit(async (values: FaqSchemaType) => {
    try {
      setLoading(true);
      const response = await FaqAPI.create(values);
      if (response.success) {
        toast.success("FAQ created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(response.message || "Unable to create FAQ");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateFaq = handleSubmit(async (values: FaqSchemaType) => {
    try {
      if (!faq) return toast.error("No FAQ selected");
      setLoading(true);
      const payload = getDiff(faq, values);
      if (!payload) {
        toast.warning("No changes to update");
        return;
      }
      const res = await FaqAPI.update(faq.id, payload);
      if (res.success) {
        toast.success("FAQ updated!");
        setSuccess(true);
      } else {
        toast.error(res.message || "Unable to update FAQ");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const deleteFaq = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await FaqAPI.delete(id);
      if (response.success) {
        toast.success("FAQ deleted!");
        await getFaqs();
      }
    } catch (err: any) {
      console.error("Delete error:", err.message);
    } finally {
      setLoading(false);
    }
  }, [getFaqs]);

  return {
    // form
    control,
    reset,
    getValues,
    setValue,

    // actions
    getFaqs,
    addFaq,
    updateFaq,
    deleteFaq,

    // state
    loading,
    fetching,
    success,
    setSuccess,
    faqs,
    faq,
    setFaq,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
  };
}
