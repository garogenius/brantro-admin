"use client";

import { useCallback, useState } from "react";
import { toast } from "react-toastify";
import { UserAPI } from "@/lib/api/user.api";
import { UserModel, UserAnalytics, UsersListResponsePayload, UserStatusUpdatePayload } from "@/types/user.model";

export default function useUsers(initialFilter: Record<string, any> = {}, initialLimit: number = 15) {
  const [users, setUsers] = useState<UserModel[]>([]);
  const [analytics, setAnalytics] = useState<UserAnalytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0); // 0-based
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Record<string, any>>(initialFilter);
  const [limit, setLimit] = useState(initialLimit);

  const getUsers = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await UserAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await UserAPI.list({ page: currentPage, limit, filter });

      if (response?.success) {
        const payload = response.payload as UsersListResponsePayload;
        setUsers(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
        setAnalytics(payload?.analytic || null);
      }
    } catch (err: any) {
      console.error("Fetch users error:", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  const updateUser = useCallback(async (id: number, patch: Partial<UserModel>) => {
    try {
      setLoading(true);
      const response = await UserAPI.update(id, patch);
      if (response.success) {
        toast.success("User updated!");
        setSuccess(true);
        await getUsers();
      } else {
        toast.error(response.message || "Unable to update user");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getUsers]);

  const deleteUser = useCallback(async (id: number) => {
    try {
      setLoading(true);
      const response = await UserAPI.delete(id);
      if (response.success) {
        toast.success("User deleted!");
        setSuccess(true);
        await getUsers();
      } else {
        toast.error(response.message || "Unable to delete user");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getUsers]);

  const updateUserStatus = useCallback(async (id: number, payload: UserStatusUpdatePayload) => {
    try {
      setLoading(true);
      const response = await UserAPI.updateStatus(id, payload);
      if (response.success) {
        toast.success("Status updated!");
        setSuccess(true);
        await getUsers();
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [getUsers]);

  const getUserDetail = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await UserAPI.detail(id);
      return response;
    } catch (err: any) {
      console.error("Detail error:", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  return {
    // actions
    getUsers,
    updateUser,
    updateUserStatus,
    deleteUser,
    getUserDetail,
    assignManager: async (userId: number, managerId: number, remark: string) => {
      try {
        setLoading(true);
        const response = await UserAPI.assignManager(userId, { managerId, remark });
        if (response.success) {
          toast.success("Manager assigned successfully");
          return true;
        } else {
          toast.error(response.message || "Failed to assign manager");
          return false;
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
        return false;
      } finally {
        setLoading(false);
      }
    },

    // state
    users,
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
