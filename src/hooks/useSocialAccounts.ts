"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SocialAccountAPI } from "@/lib/api/social-account.api";
import { Filter } from "@/types/filter.model";
import { SocialAccount } from "@/types/social-account.model";
import { socialAccountSchema, SocialAccountSchemaType } from "@/lib/validators/social-account.schema";
import { toast } from "react-toastify";

export default function useSocialAccounts() {
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>([]);
  const [socialAccount, setSocialAccount] = useState<SocialAccount | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(undefined);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<SocialAccountSchemaType | any>({
    resolver: zodResolver(socialAccountSchema),
    defaultValues: {
      platform: "",
      handle: "",
      profileUrl: "",
      followers: "1", // Default to first range option
      isPrimary: false,
      isActive: true,
      userId: undefined,
    },
  });

  const getSocialAccounts = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await SocialAccountAPI.search({ q: search, page: currentPage, size: limit, filter })
        : filter?.userId
          ? await SocialAccountAPI.getByUser(filter.userId, { page: currentPage, size: limit, filter })
          : await SocialAccountAPI.list({ page: currentPage, size: limit, filter });

      if (response?.success) {
        setSocialAccounts((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const getSocialAccountById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await SocialAccountAPI.getOne(id);
      if (response?.success) setSocialAccount(response.payload as any);
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  const addSocialAccount = handleSubmit(async (values: any) => {
    try {
      setLoading(true);

      // If setting as primary, unset other primary accounts
      if (values.isPrimary) {
        const primaryAccounts = socialAccounts.filter(acc => acc.isPrimary);
        for (const account of primaryAccounts) {
          try {
            await SocialAccountAPI.update(account.id, { isPrimary: false });
          } catch (err) {
            console.error(`Failed to unset primary for account ${account.id}:`, err);
          }
        }
      }

      const res = await SocialAccountAPI.create(values);
      if (res.success) {
        toast.success("Social account created!");
        setSuccess(true);
        reset();
        // Refresh the list to show updated primary status
        await getSocialAccounts();
      } else {
        toast.error(res.message || "Unable to create social account");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const updateSocialAccount = (id: number) => handleSubmit(async (values: any) => {
    try {
      setLoading(true);

      // If setting as primary, unset other primary accounts
      if (values.isPrimary) {
        const primaryAccounts = socialAccounts.filter(acc => acc.isPrimary && acc.id !== id);
        for (const account of primaryAccounts) {
          try {
            await SocialAccountAPI.update(account.id, { isPrimary: false });
          } catch (err) {
            console.error(`Failed to unset primary for account ${account.id}:`, err);
          }
        }
      }

      const res = await SocialAccountAPI.update(id, values);
      if (res.success) {
        toast.success("Social account updated!");
        setSuccess(true);
        // Refresh the list to show updated primary status
        await getSocialAccounts();
      } else {
        toast.error(res.message || "Unable to update social account");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const deleteSocialAccount = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const res = await SocialAccountAPI.delete(id);
      if (res.success) {
        toast.success("Social account deleted!");
        await getSocialAccounts();
      }
    } catch (err: any) {
      console.error("Delete error", err.message);
    } finally {
      setLoading(false);
    }
  }, [getSocialAccounts]);

  return {
    control,
    reset,
    setValue,
    getValues,

    addSocialAccount,
    updateSocialAccount,
    deleteSocialAccount,

    getSocialAccounts,
    getSocialAccountById,

    socialAccounts,
    socialAccount,
    setSocialAccount,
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






