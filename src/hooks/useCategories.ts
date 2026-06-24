"use client";

import { useState, useEffect, useCallback, useRef } from "react";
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

export default function useCategories(initialFilter?: Filter, customLimit?: number) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, _setCategory] = useState<Category>();
  const categoryRef = useRef<Category | undefined>();

  const setCategory = useCallback((c?: Category) => {
    categoryRef.current = c;
    _setCategory(c);
  }, []);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = customLimit || 20;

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
          })
        : await CategoryAPI.list({
            page: currentPage,
            limit,
          });

      if (response.success) {
        let fetchedCategories = response.payload?.page || [];

        // Apply client-side filtering since the backend does not support it
        if (filter?.type) {
          const expectedType = String(filter.type).trim().toUpperCase();
          fetchedCategories = fetchedCategories.filter(
            (c: Category) => String(c.type || "").trim().toUpperCase() === expectedType
          );
        }

        setCategories(fetchedCategories);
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
      const currentCategory = categoryRef.current;
      if (!currentCategory) return toast.error("No category selected");

      setLoading(true);

      const payload = getDiff(currentCategory, values);

      if (!payload) {
        toast.warning("No changes to update");
        return;
      }

      const response = await CategoryAPI.update(currentCategory.id, payload);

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
    setCategory,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
  };
}
