"use client";

import { useEffect, useState, useCallback } from "react";
import { TemplateAPI } from "@/lib/api/template.api";
import { Filter } from "@/types/filter.model";
import { Template } from "@/types/template.model";
import { toast } from "react-toastify";
import { UploadedFileResponse } from "@/types/file.model";
import { FileAPI } from "@/lib/api/file.api";
import { useForm } from "react-hook-form";
import {
  templateSchema,
  TemplateSchemaType,
} from "@/lib/validators/template.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { getDiff } from "@/types/utils";
import { useAuthStore } from "@/store/auth.store";

export default function useTemplates(initialFilter?: Filter) {
  const authenticatedUser = useAuthStore((state) => state.user);

  const isAdmin =
    authenticatedUser?.role === "ADMIN" ||
    authenticatedUser?.role === "SUPER_ADMIN";

  const [loading, setLoading] = useState(false); // submission loading
  const [fetching, setFetching] = useState(false); // data fetching loader
  const [templates, setTemplates] = useState<Template[]>([]);
  const [template, setTemplate] = useState<Template>();
  const [currentPage, setCurrentPage] = useState(0); // page starts from 0
  const [totalPages, setTotalPages] = useState(1);
  const [success, setSuccess] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = 20;

  const { control, handleSubmit, setValue, getValues, reset } = useForm<
    TemplateSchemaType | any
  >({
    resolver: zodResolver(templateSchema),
    defaultValues: {
      title: "",
      description: "",
      categoryId: 0,
      type: "",
      designUrl: "",
      thumbnail: "",
      fileUrl: "",
      tags: "",
      features: "",
      specifications: "",
      videoClip: "",
      videoFile: undefined,
      price: 0,
      discount: 0,
      thumbnailFile: undefined,
      designFile: undefined,
    },
  });

  useEffect(() => {
    if (!template) return;
    reset({
      title: template.title ?? "",
      description: template.description ?? "",
      categoryId: template.categoryId ?? 0,
      type: template.type ?? "",
      designUrl: template.designUrl ?? "",
      thumbnail: template.thumbnail ?? "",
      fileUrl: template.fileUrl ?? "",
      tags: template.tags ?? "",
      features: template.features ?? "",
      specifications: template.specifications ?? "",
      videoClip: template.videoClip ?? "",
      videoFile: undefined,
      price: template.price ?? 0,
      discount: template.discount ?? 0,
      thumbnailFile: undefined,
      designFile: undefined,
    });
  }, [template, reset]);

  // ---------------------------------------------------
  // GET TEMPLATES (ADMIN or USER)
  // ---------------------------------------------------
  const getTemplates = useCallback(async () => {
    if (!authenticatedUser) return;
    try {
      setFetching(true);

      let response;

      if (isAdmin) {
        response = search
          ? filter?.userId
            ? await TemplateAPI.searchByUserId({ userId: filter.userId, page: currentPage, limit, search, ...filter })
            : await TemplateAPI.search({ page: currentPage, limit, search, ...filter })
          : filter?.userId
            ? await TemplateAPI.getByUser(filter.userId, { page: currentPage, limit, ...filter })
            : await TemplateAPI.list({ page: currentPage, limit, ...filter });
      } else {
        response = search
          ? await TemplateAPI.getByUser(authenticatedUser.id, {
            page: currentPage,
            limit,
            search,
            ...filter,
          })
          : await TemplateAPI.getByUser(authenticatedUser.id, {
            page: currentPage,
            limit,
            filter,
          });
      }
      if (response?.success) {
        console.log("template:", response.payload?.page || []);
        setTemplates(response.payload?.page || []); // backend returns `page`
        setTotalPages(response.payload?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter, authenticatedUser, isAdmin]);

  // ---------------------------------------------------
  // GET SINGLE TEMPLATE
  // ---------------------------------------------------
  const getTemplateById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await TemplateAPI.getOne(id);
      if (response.success) setTemplate(response.payload);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  // ---------------------------------------------------
  // CREATE TEMPLATE
  // ---------------------------------------------------
  const addTemplate = handleSubmit(async (values: any) => {
    try {
      setLoading(true);

      // Thumbnail upload required
      if (values.thumbnailFile) {
        const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.thumbnailFile,
          { prefix: "template-thumbnail" }
        );
        values.thumbnail = thumbnailRes.s3Key;
      } else {
        return toast.error("Thumbnail is required");
      }

      // Design file upload (optional)
      if (values.designFile) {
        const fileRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.designFile,
          { prefix: "template-file" }
        );
        values.fileUrl = fileRes.s3Key;
      }

      // Video clip upload (optional)
      if (values.videoFile) {
        const videoRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.videoFile,
          { prefix: "template-video" }
        );
        values.videoClip = videoRes.s3Key;
      }

      delete values.thumbnailFile;
      delete values.designFile;
      delete values.videoFile;

      const response = await TemplateAPI.create(values);
      if (response.success) {
        toast.success("Template created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(response.message || "Unable to upload template");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  // ---------------------------------------------------
  // UPDATE TEMPLATE
  // ---------------------------------------------------
  const updateTemplate = handleSubmit(async (values: any) => {
    try {
      setLoading(true);

      // Thumbnail upload
      if (values.thumbnailFile) {
        const thumbnailRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.thumbnailFile,
          { prefix: "template-thumbnail" }
        );
        values.thumbnail = thumbnailRes.s3Key;
      }

      // Design file upload
      if (values.designFile) {
        const fileRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.designFile,
          { prefix: "template-file" }
        );
        values.fileUrl = fileRes.s3Key;
      }

      // Video clip upload
      if (values.videoFile) {
        const videoRes: UploadedFileResponse = await FileAPI.uploadSingle(
          values.videoFile,
          { prefix: "template-video" }
        );
        values.videoClip = videoRes.s3Key;
      }

      delete values.thumbnailFile;
      delete values.designFile;
      delete values.videoFile;

      if (template) {
        const payload = getDiff(template, values);

        if (payload) {
          const response = await TemplateAPI.update(template.id, payload);
          if (response.success) {
            toast.success("Template updated!");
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
  },);

  const deleteTemplate = useCallback(
    async (id: number) => {
      try {
        setLoading(true);
        const response = await TemplateAPI.delete(id);

        if (response?.success) {
          toast.success("Template deleted!");
          await getTemplates(); // reload list properly
        }
      } catch (err: any) {
        console.error("Delete error", err.message);
      } finally {
        setLoading(false);
      }
    },
    [getTemplates]
  );

  return {
    reset,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    getTemplates,
    getTemplateById,
    control,
    loading,
    fetching,
    setValue,
    getValues,
    success,
    setSuccess,
    templates,
    template,
    currentPage,
    totalPages,
    setCurrentPage,
    setSearch,
    search,
    filter,
    setFilter,
  };
}
