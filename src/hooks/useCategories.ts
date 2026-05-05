"use client";

import { useState, useEffect, useCallback } from "react";
import { Category } from "@/types/category.model";
import { CategoryAPI } from "@/lib/api/category.api";
import {
  CategorySchemaType,
  categorySchema,
} from "@/lib/validators/category.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getDiff } from "@/types/utils";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";

export default function useCategories(initialFilter?: Filter) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<Category>();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = 20;

  const { control, handleSubmit, setValue, getValues, reset } =
    useForm<CategorySchemaType>({
      resolver: zodResolver(categorySchema),
      defaultValues: {
        name: "",
        type: "TEMPLATE",
        description: "",
      },
    });

  // ------------------------------------------
  // GET CATEGORIES
  // ------------------------------------------
  const getCategories = useCallback(async () => {
    try {
      setFetching(true);

      const response = search
        ? await CategoryAPI.search({
            page: currentPage,
            limit,
            search,
            ...filter,
          })
        : await CategoryAPI.list({
            page: currentPage,
            limit,
            ...filter,
          });

      if (response.success) {
        setCategories(response.payload?.page || []);
        setTotalPages(response.payload?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  // ------------------------------------------
  // GET ONE CATEGORY
  // ------------------------------------------
  const getCategoryById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await CategoryAPI.getOne(id);
      if (response.success) setCategory(response.payload);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  // ------------------------------------------
  // CREATE CATEGORY
  // ------------------------------------------
  const addCategory = handleSubmit(async (values: CategorySchemaType) => {
    try {
      setLoading(true);
      const response = await CategoryAPI.create(values);

      if (response.success) {
        toast.success("Category created!");
        setSuccess(true);
        reset();
      } else {
        toast.error(response.message || "Unable to create category");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  // ------------------------------------------
  // UPDATE CATEGORY
  // ------------------------------------------
  const updateCategory = handleSubmit(async (values: CategorySchemaType) => {
    try {
      if (!category) return toast.error("No category selected");

      setLoading(true);

      const payload = getDiff(category, values);

      if (!payload) {
        toast.warning("No changes to update");
        return;
      }

      const response = await CategoryAPI.update(category.id, payload);

      if (response.success) {
        toast.success("Category updated!");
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

  // ------------------------------------------
  // DELETE CATEGORY
  // ------------------------------------------
  const deleteCategory = useCallback(
    async (id: number) => {
      try {
        setLoading(true);
        const response = await CategoryAPI.delete(id);

        if (response.success) {
          toast.success("Category deleted!");
          await getCategories();
        }
      } catch (err: any) {
        console.error("Delete error:", err.message);
      } finally {
        setLoading(false);
      }
    },
    [getCategories],
  );

  useEffect(() => {
    getCategories();
  }, [filter]);

  return {
    // form
    control,
    getValues,
    setValue,
    reset,

    // actions
    addCategory,
    updateCategory,
    deleteCategory,
    getCategories,
    getCategoryById,

    // state
    loading,
    fetching,
    success,
    setSuccess,
    categories,
    category,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
  };
}
