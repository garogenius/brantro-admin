"use client";

import { useEffect, useState, useCallback } from "react";
import { Filter } from "@/types/filter.model";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { locationSchema, LocationSchemaType } from "@/lib/validators/location.schema";
import { LocationAPI } from "@/lib/api/location.api";
import { LocationModel } from "@/types/location.model";
import { useAuthStore } from "@/store/auth.store";
import { FileAPI } from "@/lib/api/file.api";
import { UploadedFileResponse } from "@/types/file.model";
import { getDiff } from "@/types/utils";

export default function useLocations(initialFilter?: Filter) {
  const authenticatedUser = useAuthStore.getState().user;
  const isAdmin = authenticatedUser?.role === "ADMIN" || authenticatedUser?.role === "SUPER_ADMIN";

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [locations, setLocations] = useState<LocationModel[]>([]);
  const [location, setLocation] = useState<LocationModel | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [success, setSuccess] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = 20;

  const { control, handleSubmit, setValue, getValues, reset } = useForm<LocationSchemaType | any>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      title: "",
      type: "SCREEN",
      categoryId: 0,
      description: "",
      features: "",
      address: "",
      city: "",
      state: "",
      country: "",
      priceRangeStart: 0,
      priceRangeEnd: 0,
      priceRange: "",
      rateUnit: "DAY",
      totalSlots: 0,
      thumbnail: "",
      latitude: null,
      longitude: null,
      thumbnailFile: undefined,

      class: "",
      coverageAreas: [],
      estimatedReach: 0,
      gallery: [],
      videoClip: "",
      galleryFiles: [],
      videoClipFile: undefined,

    },
  });

  const getLocations = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await LocationAPI.search({ page: currentPage, limit, q: search, ...filter })
        : await LocationAPI.list({ page: currentPage, limit, ...filter });

      if (response?.success) {
        setLocations((response as any).payload?.page || []);
        setTotalPages((response as any).payload?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const deleteLocation = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await LocationAPI.delete(id);
      if (response?.success) {
        toast.success("Location deleted!");
        await getLocations();
      }
    } catch (err: any) {
      console.error("Delete error", err.message);
    } finally {
      setLoading(false);
    }
  }, [getLocations]);

  const getScreenById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await LocationAPI.getScreenById(id);
      if (response.success) {
        const payload = { ...response.payload } as any;
        if (payload.baseRateUnit && !payload.rateUnit) {
          payload.rateUnit = payload.baseRateUnit;
        }
        setLocation((prev) => {
          const definedEntries = Object.entries(payload || {}).filter(([k, v]) => {
            if (v === undefined || v === null) return false;
            if (k === 'thumbnail' && (v === '' || v === null)) return false;
            return true;
          });
          return { ...(prev || {}), ...(Object.fromEntries(definedEntries) as any) } as LocationModel;
        });
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const getLocationById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await LocationAPI.getOne(id);
      if (response.success) {
        const payload = { ...response.payload } as any;
        if (payload.baseRateUnit && !payload.rateUnit) {
          payload.rateUnit = payload.baseRateUnit;
        }
        setLocation((prev) => {
          const definedEntries = Object.entries(payload || {}).filter(([k, v]) => {
            if (v === undefined || v === null) return false;
            if (k === 'thumbnail' && (v === '' || v === null)) return false;
            return true;
          });
          return { ...(prev || {}), ...(Object.fromEntries(definedEntries) as any) } as LocationModel;
        });
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    if (!location) return;
    const loadFields = () => {
      setValue("class", (location as any).class || "");
      setValue("coverageAreas", (location as any).coverageAreas || []);
      setValue("estimatedReach", (location as any).estimatedReach || 0);
      setValue("gallery", (location as any).gallery || []);
      setValue("videoClip", (location as any).videoClip || "");
    };
    loadFields();
  }, [location, setValue]);

  const addLocation = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      // Require thumbnail on create (Template pattern)
      if (values.thumbnailFile) {
        const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(values.thumbnailFile, {
          prefix: "location-thumbnail",
        });
        values.thumbnail = thumbnailRes.s3Key;
      } else {
        toast.error("Thumbnail is required");
        return;
      }

      if (values.videoFile) {
        const videoRes: UploadedFileResponse = await FileAPI.uploadSingle(values.videoFile, {
          prefix: "location-video",
        });
        values.videoClip = videoRes.s3Key;
      }

      delete values.thumbnailFile;
      delete values.videoFile;

      if (values.videoClipFile) {
        const videoRes: UploadedFileResponse = await FileAPI.uploadSingle(values.videoClipFile, {
          prefix: "location-video",
        });
        values.videoClip = videoRes.s3Key;
      }
      delete values.videoClipFile;

      if (values.galleryFiles && values.galleryFiles.length > 0) {
        const galleryRes: UploadedFileResponse[] = await FileAPI.uploadBulk(values.galleryFiles, {
          prefix: "location-gallery",
        });
        values.gallery = galleryRes.map(res => res.s3Key);
      }
      delete values.galleryFiles;

      if (values.estimatedReach && !Array.isArray(values.estimatedReach)) {
        values.estimatedReach = [Number(values.estimatedReach)];
      }

      if (values.priceRangeStart !== undefined && values.priceRangeEnd !== undefined) {
        values.priceRange = `${values.priceRangeStart} - ${values.priceRangeEnd}`;
      }
      delete values.priceRangeStart;
      delete values.priceRangeEnd;

      const response = await LocationAPI.create(values);
      if (response.success) {
        toast.success("Location created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(response.message || "Unable to create location");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateLocation = handleSubmit(async (values: any) => {
    try {
      setLoading(true);
      if (location) {
        if (values.thumbnailFile) {
          const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(values.thumbnailFile, {
            prefix: "location-thumbnail",
          });
          values.thumbnail = thumbnailRes.s3Key;
        }
        delete values.thumbnailFile;

        if (values.videoClipFile) {
          const videoRes: UploadedFileResponse = await FileAPI.uploadSingle(values.videoClipFile, {
            prefix: "location-video",
          });
          values.videoClip = videoRes.s3Key;
        }
        delete values.videoClipFile;

        if (values.galleryFiles && values.galleryFiles.length > 0) {
          const galleryRes: UploadedFileResponse[] = await FileAPI.uploadBulk(values.galleryFiles, {
            prefix: "location-gallery",
          });
          values.gallery = galleryRes.map(res => res.s3Key);
        }
        delete values.galleryFiles;

        if (values.estimatedReach && !Array.isArray(values.estimatedReach)) {
          values.estimatedReach = [Number(values.estimatedReach)];
        }


        if (values.priceRangeStart !== undefined && values.priceRangeEnd !== undefined) {
          values.priceRange = `${values.priceRangeStart} - ${values.priceRangeEnd}`;
        }
        delete values.priceRangeStart;
        delete values.priceRangeEnd;

        const payload: any = getDiff(location as any, values);
        if (payload) {
          if (Object.keys(payload).length === 0) {
            toast.warning("No changes to update!");
            return;
          }

          const response = await LocationAPI.update(location.id, payload);
          if (response.success) {
            toast.success("Location updated!");
            setSuccess(true);
          } else {
            toast.error(response.message || "Unable to update");
          }
        } else {
          toast.warning("No changes to update!");
        }
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  return {
    reset,
    addLocation,
    updateLocation,
    deleteLocation,
    getLocations,
    getScreenById,
    getLocationById,
    control,
    loading,
    fetching,
    setValue,
    getValues,
    success,
    setSuccess,
    locations,
    location,
    currentPage,
    totalPages,
    setCurrentPage,
    setSearch,
    search,
    filter,
    setFilter,
  };
}
