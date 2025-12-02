"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { Announcement } from "@/types/announcement.model";
import { AnnouncementAPI } from "@/lib/api/announcement.api";
import { AnnouncementSchemaType, announcementSchema } from "@/lib/validators/announcement.schema";
import { getDiff } from "@/types/utils";

export default function useAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [announcement, setAnnouncement] = useState<Announcement>();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const size = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<AnnouncementSchemaType>({
    resolver: zodResolver(announcementSchema),
    defaultValues: {
      title: "",
      description: "",
      actionURL: "",
      actionText: "",
      audience: "USER",
      category: "",
    },
  });

  const getAnnouncements = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await AnnouncementAPI.search({ page: currentPage, size, q: search })
        : await AnnouncementAPI.list({ page: currentPage, size });

      if (response.success) {
        const payload: any = response.payload;
        setAnnouncements(payload?.data || []);
        setTotalPages(payload?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search]);

  const addAnnouncement = handleSubmit(async (values: AnnouncementSchemaType) => {
    try {
      setLoading(true);
      const response = await AnnouncementAPI.create(values);
      if (response.success) {
        toast.success("Announcement created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(response.message || "Unable to create");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateAnnouncement = handleSubmit(async (values: AnnouncementSchemaType) => {
    try {
      if (!announcement) return toast.error("No announcement selected");
      setLoading(true);
      const payload = getDiff(announcement, values);
      if (!payload) return toast.warning("No changes to update");
      const response = await AnnouncementAPI.update(announcement.id, payload);
      if (response.success) {
        toast.success("Announcement updated!");
        setSuccess(true);
      } else {
        toast.error(response.message || "Unable to update");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const deleteAnnouncement = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await AnnouncementAPI.delete(id);
      if (response.success) {
        toast.success("Announcement deleted!");
        await getAnnouncements();
      }
    } catch (err: any) {
      console.error("Delete error:", err.message);
    } finally {
      setLoading(false);
    }
  }, [getAnnouncements]);

  return {
    // form
    control,
    reset,
    setValue,
    getValues,

    // actions
    getAnnouncements,
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,

    // state
    loading,
    fetching,
    success,
    setSuccess,
    announcements,
    announcement,
    setAnnouncement,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
  };
}
