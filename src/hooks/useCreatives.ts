"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  creativeSchema,
  CreativeSchemaType,
} from "@/lib/validators/creative.schema";
import { CreativeAPI } from "@/lib/api/creative.api";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";
import { FileAPI } from "@/lib/api/file.api";
import { UploadedFileResponse } from "@/types/file.model";
import { CreativeModel } from "@/types/creative.model";

export default function useCreatives(initialFilter?: Filter) {
  const [creatives, setCreatives] = useState<CreativeModel[]>([]);
  const [creative, setCreative] = useState<CreativeModel | undefined>(
    undefined,
  );
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<
    CreativeSchemaType | any
  >({
    resolver: zodResolver(creativeSchema),
    defaultValues: {
      title: "",
      categoryId: null,
      description: "",
      type: "IMAGE",
      format: "STANDARD",
      tags: [],
      features: [],
      fileUrl: "",
      thumbnail: "",
      durationInSeconds: 0,
      width: null,
      height: null,
      fileSizeMB: undefined,
      fileFile: undefined,
      thumbnailFile: undefined,
      price: 0,
      discount: 0,
    },
  });

  const getCreatives = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await CreativeAPI.search({
            q: search,
            page: currentPage,
            size: limit,
            filter,
          })
        : await CreativeAPI.list({ page: currentPage, size: limit, filter });

      if (response?.success) {
        setCreatives((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const getCreativeById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await CreativeAPI.getOne(id);
      if (response?.success) setCreative(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const addCreative = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      // Optional thumbnail
      if (values.thumbnailFile) {
        const thumbRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.thumbnailFile,
          { prefix: "creative-thumbnail" },
        );
        values.thumbnail = thumbRes.s3Key;
      }
      // File upload optional, sets fileUrl
      if (values.fileFile) {
        const fileRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.fileFile,
          { prefix: "creative-file" },
        );
        values.fileUrl = fileRes.s3Key;
      }

      delete values.thumbnailFile;
      delete values.fileFile;

      const res = await CreativeAPI.create(values);
      if (res.success) {
        toast.success("Creative created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(res.message || "Unable to create creative");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateCreative = handleSubmit(async (values: any) => {
    try {
      if (!creative) return toast.error("No creative selected");
      setLoading(true);
      if (values.thumbnailFile) {
        const thumbRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.thumbnailFile,
          { prefix: "creative-thumbnail" },
        );
        values.thumbnail = thumbRes.s3Key;
      }
      if (values.fileFile) {
        const fileRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.fileFile,
          { prefix: "creative-file" },
        );
        values.fileUrl = fileRes.s3Key;
      }
      delete values.thumbnailFile;
      delete values.fileFile;

      const res = await CreativeAPI.update(creative.id, values);
      if (res.success) {
        toast.success("Creative updated!");
        setSuccess(true);
      } else {
        toast.error(res.message || "Unable to update creative");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const deleteCreative = useCallback(
    async (id: number) => {
      try {
        setLoading(true);
        const res = await CreativeAPI.delete(id);
        if (res.success) {
          toast.success("Creative deleted!");
          await getCreatives();
        }
      } catch (err: any) {
        console.error("Delete error", err.message);
      } finally {
        setLoading(false);
      }
    },
    [getCreatives],
  );

  return {
    control,
    reset,
    setValue,
    getValues,

    addCreative,
    updateCreative,
    deleteCreative,

    getCreatives,
    getCreativeById,

    creatives,
    creative,
    setCreative,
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
