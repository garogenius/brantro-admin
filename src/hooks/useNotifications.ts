"use client";

import { useState, useCallback } from "react";
import { toast } from "react-toastify";
import { NotificationAPI } from "@/lib/api/notification.api";
import { AppNotification } from "@/types/notification.model";

export default function useNotifications() {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const size = 20;

  const getNotifications = useCallback(async () => {
    try {
      setFetching(true);
      const response = await NotificationAPI.list({ page: currentPage, size });
      if (response.success) {
        const payload: any = response.payload;
        setNotifications(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch notifications error:", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, size]);

  const createNotification = async (values: any, onSuccess?: () => void) => {
    try {
      setLoading(true);
      const response = await NotificationAPI.create(values);
      if (response.success) {
        toast.success("Notification sent!");
        getNotifications();
        if (onSuccess) onSuccess();
      } else {
        toast.error(response.message || "Failed to send notification");
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const updateNotificationStatus = async (id: number, status: string = "READ") => {
    try {
      setLoading(true);
      const response = await NotificationAPI.updateStatus(id, status);
      if (response.success) {
        getNotifications();
      }
    } catch (err: any) {
      console.error("Update notification error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearAllNotifications = async () => {
    try {
      setLoading(true);
      const response = await NotificationAPI.deleteAll();
      if (response.success) {
        toast.success("All notifications cleared");
        getNotifications();
      } else {
        toast.error(response.message || "Failed to clear notifications");
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return {
    notifications,
    loading,
    fetching,
    currentPage,
    totalPages,
    setCurrentPage,
    getNotifications,
    createNotification,
    updateNotificationStatus,
    clearAllNotifications,
  };
}
