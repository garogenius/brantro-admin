"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  serviceSchema,
  ServiceSchemaType,
} from "@/lib/validators/service.schema";
import { ServiceAPI } from "@/lib/api/service.api";
import { Service } from "@/types/service.model";
import { toast } from "react-toastify";
import { getDiff } from "@/types/utils";
import { Filter } from "@/types/filter.model";
import { FileAPI } from "@/lib/api/file.api";
import { UploadedFileResponse } from "@/types/file.model";
import { useRouter } from "next/navigation";

export default function useServices() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [service, setService] = useState<Service | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(undefined);
  const limit = 20;

  const defaultValues = {
    title: "",
    description: "",
    type: "",
    price: 0,
    pricingUnit: "",
    discount: null,
    deliveryTime: 0,
    deliveryTimeUnit: "",
    revisionCount: null,
    deliveryFormats: [],
    features: [],
    requirements: [],
    sampleUrl: "",
    thumbnail: "",
    gallery: [],
    specifications: "",
    coverageAreas: [],
    estimatedReach: 0,
    tags: [],
    sampleFile: undefined,
    thumbnailFile: undefined,
    galleryFiles: [],
    offeringType: "",
    riderRequirements: "",
    sampleTracks: [],
    showReels: [],
    sampleTracksFiles: [],
    showReelsFiles: [],
  };
  const { control, handleSubmit, reset, setValue, getValues, watch } = useForm<
    ServiceSchemaType | any
  >({
    resolver: zodResolver(serviceSchema),
    defaultValues: defaultValues,
  });

  const getServices = useCallback(async () => {
    try {
      setFetching(true);

      const response = search
        ? await ServiceAPI.search({
            page: currentPage,
            size: limit,
            q: search,
            filter,
          })
        : await ServiceAPI.list({ page: currentPage, limit, filter });

      if (response?.success) {
        setServices((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const getServiceById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await ServiceAPI.getOne(id);
      if (response.success) {
        const payload = response.payload as Service;
        setService((prev) => ({ ...(prev || {}), ...(payload || {}) }));
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const addService = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      // Thumbnail required (mirror Template/Location behavior)
      if (values.thumbnailFile) {
        const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.thumbnailFile,
          {
            prefix: "service-thumbnail",
          },
        );
        values.thumbnail = thumbnailRes.s3Key;
      } else {
        toast.error("Thumbnail is required");
        return;
      }

      // Sample file optional: if provided, upload and set sampleUrl
      if (values.sampleFile) {
        const sampleRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.sampleFile,
          {
            prefix: "service-sample",
          },
        );
        values.sampleUrl = sampleRes.s3Key;
      }

      delete values.thumbnailFile;
      delete values.sampleFile;

      // Convert tags from comma-separated string to array
      if (typeof values.tags === "string" && values.tags.trim()) {
        values.tags = values.tags
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean);
      } else if (!values.tags) {
        values.tags = [];
      }

      // Gallery upload
      if (values.galleryFiles && values.galleryFiles.length > 0) {
        const galleryRes: UploadedFileResponse[] = await FileAPI.uploadBulk(
          values.galleryFiles,
          {
            prefix: "service-gallery",
          },
        );
        values.gallery = galleryRes.map((res) => res.s3Key);
      }
      delete values.galleryFiles;

      // Sample Tracks upload
      if (values.sampleTracksFiles && values.sampleTracksFiles.length > 0) {
        const tracksRes: UploadedFileResponse[] = await FileAPI.uploadBulk(
          values.sampleTracksFiles,
          {
            prefix: "service-tracks",
          },
        );
        values.sampleTracks = tracksRes.map((res) => res.s3Key);
      }
      delete values.sampleTracksFiles;

      // Show Reels upload
      if (values.showReelsFiles && values.showReelsFiles.length > 0) {
        const reelsRes: UploadedFileResponse[] = await FileAPI.uploadBulk(
          values.showReelsFiles,
          {
            prefix: "service-reels",
          },
        );
        values.showReels = reelsRes.map((res) => res.s3Key);
      }
      delete values.showReelsFiles;

      const response = await ServiceAPI.create(values);
      if (response.success) {
        toast.success("Service uploaded!");
        setSuccess(true);
        reset(defaultValues);
        router.push("/services");
      } else {
        toast.error(response.message || "Unable to upload service");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateService = handleSubmit(async (values: any) => {
    try {
      if (!service) return toast.error("No service selected");
      setLoading(true);

      // Optional thumbnail change
      if (values.thumbnailFile) {
        const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.thumbnailFile,
          {
            prefix: "service-thumbnail",
          },
        );
        values.thumbnail = thumbnailRes.s3Key;
      }
      // Optional sample file change
      if (values.sampleFile) {
        const sampleRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.sampleFile,
          {
            prefix: "service-sample",
          },
        );
        values.sampleUrl = sampleRes.s3Key;
      }

      delete values.thumbnailFile;
      delete values.sampleFile;

      // Convert tags from comma-separated string to array
      if (typeof values.tags === "string" && values.tags.trim()) {
        values.tags = values.tags
          .split(",")
          .map((t: string) => t.trim())
          .filter(Boolean);
      } else if (!values.tags) {
        values.tags = [];
      }

      // Gallery upload
      if (values.galleryFiles && values.galleryFiles.length > 0) {
        const galleryRes: UploadedFileResponse[] = await FileAPI.uploadBulk(
          values.galleryFiles,
          {
            prefix: "service-gallery",
          },
        );
        values.gallery = galleryRes.map((res) => res.s3Key);
      }
      delete values.galleryFiles;

      // Sample Tracks upload
      if (values.sampleTracksFiles && values.sampleTracksFiles.length > 0) {
        const tracksRes: UploadedFileResponse[] = await FileAPI.uploadBulk(
          values.sampleTracksFiles,
          {
            prefix: "service-tracks",
          },
        );
        values.sampleTracks = tracksRes.map((res) => res.s3Key);
      }
      delete values.sampleTracksFiles;

      // Show Reels upload
      if (values.showReelsFiles && values.showReelsFiles.length > 0) {
        const reelsRes: UploadedFileResponse[] = await FileAPI.uploadBulk(
          values.showReelsFiles,
          {
            prefix: "service-reels",
          },
        );
        values.showReels = reelsRes.map((res) => res.s3Key);
      }
      delete values.showReelsFiles;

      const payload = getDiff(service, values);
      if (!payload) {
        toast.warning("No changes to update");
        return;
      }

      const response = await ServiceAPI.update(service.id, payload);
      if (response.success) {
        toast.success("Service updated!");
        setSuccess(true);
        router.push("/services");
      } else {
        toast.error(response.message || "Unable to update");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const deleteService = useCallback(
    async (id: number) => {
      try {
        setLoading(true);
        const response = await ServiceAPI.delete(id);
        if (response.success) {
          toast.success("Service deleted!");
          await getServices();
        }
      } catch (err: any) {
        console.error("Delete error:", err.message);
      } finally {
        setLoading(false);
      }
    },
    [getServices],
  );

  return {
    // form
    control,
    reset,
    setValue,
    getValues,
    watch,

    // actions
    addService,
    updateService,
    deleteService,
    getServices,
    getServiceById,

    // state
    services,
    service,
    setService,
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
