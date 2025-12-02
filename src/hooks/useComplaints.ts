"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { complaintSchema, ComplaintSchemaType } from "@/lib/validators/complaint.schema";
import { ComplaintAPI } from "@/lib/api/complaint.api";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";
import { ComplaintModel } from "@/types/complaint";

export default function useComplaints() {
  const [complaints, setComplaints] = useState<ComplaintModel[]>([]);
  const [complaint, setComplaint] = useState<ComplaintModel | undefined>(undefined);
  const [analytics, setAnalytics] = useState<{ pending?: number; inProgress?: number; resolved?: number; declined?: number } | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(undefined);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<ComplaintSchemaType | any>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      title: "",
      description: "",
      department: "ENGINEERING",
      estateId: undefined,
      photos: [],
      photosInput: "", // multiline input helper
    },
  });

  const getComplaints = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await ComplaintAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await ComplaintAPI.list({ page: currentPage, size: limit, filter });

      if (response?.success) {
        const payload: any = response.payload as any;
        setComplaints(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
        if (payload?.analytic) setAnalytics(payload.analytic);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const getComplaintById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await ComplaintAPI.getOne(id);
      if (response?.success) setComplaint(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const addComplaint = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      if (values.photosInput) {
        values.photos = values.photosInput
          .split("\n")
          .map((t: string) => t.trim())
          .filter(Boolean);
      }
      delete values.photosInput;

      const res = await ComplaintAPI.create(values);
      if (res.success) {
        toast.success("Complaint created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(res.message || "Unable to create complaint");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateComplaint = handleSubmit(async (values: any) => {
    try {
      if (!complaint) return toast.error("No complaint selected");
      setLoading(true);
      if (values.photosInput) {
        values.photos = values.photosInput
          .split("\n")
          .map((t: string) => t.trim())
          .filter(Boolean);
      }
      delete values.photosInput;

      const res = await ComplaintAPI.update(complaint.id, values);
      if (res.success) {
        toast.success("Complaint updated!");
        setSuccess(true);
      } else {
        toast.error(res.message || "Unable to update complaint");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const deleteComplaint = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const res = await ComplaintAPI.delete(id);
      if (res.success) {
        toast.success("Complaint deleted!");
        await getComplaints();
      }
    } catch (err: any) {
      console.error("Delete error", err.message);
    } finally {
      setLoading(false);
    }
  }, [getComplaints]);

  const changeStatus = useCallback(async (id: number, status: string, statusReason?: string) => {
    try {
      setLoading(true);
      const res = await ComplaintAPI.changeStatus(id, { status, statusReason });
      if (res.success) {
        toast.success("Status updated");
        await getComplaints();
      }
    } catch (err: any) {
      console.error("Status error", err.message);
    } finally {
      setLoading(false);
    }
  }, [getComplaints]);

  return {
    control,
    reset,
    setValue,
    getValues,

    addComplaint,
    updateComplaint,
    deleteComplaint,
    changeStatus,

    getComplaints,
    getComplaintById,

    complaints,
    complaint,
    setComplaint,
    analytics,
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
