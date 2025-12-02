"use client";

import { useCallback, useState } from "react";
import { LikeAPI } from "@/lib/api/like.api";
import { LikeModel, LikeTargetType } from "@/types/like.model";

export default function useLikes() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const [analyticsCount, setAnalyticsCount] = useState<number | null>(null);
  const [userStats, setUserStats] = useState<Record<string, any> | null>(null);

  const [likes, setLikes] = useState<LikeModel[]>([]);
  const [currentPage, setCurrentPage] = useState(0); // 0-based
  const [totalPages, setTotalPages] = useState(1);
  const [size, setSize] = useState(10);

  const [targetType, setTargetType] = useState<LikeTargetType>("TEMPLATE");
  const [targetId, setTargetId] = useState<number | "">("");

  const getAnalytics = useCallback(async (params?: { targetType?: LikeTargetType; targetId?: number }) => {
    try {
      setFetching(true);
      const tt = params?.targetType ?? targetType;
      const tid = params?.targetId ?? (typeof targetId === "number" ? targetId : undefined);
      if (!tt || tid == null) {
        setAnalyticsCount(null);
        return;
      }
      const res = await LikeAPI.analytics({ targetType: tt, targetId: tid });
      if (res.success) setAnalyticsCount((res.payload as any)?.count ?? 0);
    } finally {
      setFetching(false);
    }
  }, [targetType, targetId]);

  const getUserStats = useCallback(async () => {
    try {
      setFetching(true);
      const res = await LikeAPI.userStats();
      if (res.success) setUserStats(res.payload as any);
    } finally {
      setFetching(false);
    }
  }, []);

  const getLikesByTarget = useCallback(async (params?: { targetType?: LikeTargetType; targetId?: number; page?: number; size?: number }) => {
    try {
      setFetching(true);
      const tt = params?.targetType ?? targetType;
      const tid = params?.targetId ?? (typeof targetId === "number" ? targetId : undefined);
      const page = params?.page ?? currentPage;
      const s = params?.size ?? size;
      if (!tt || tid == null) {
        setLikes([]);
        setTotalPages(1);
        return;
      }
      const res = await LikeAPI.likesByTarget({ targetType: tt, targetId: tid, page, size: s });
      if (res.success) {
        const p: any = res.payload;
        setLikes(p?.page || []);
        setTotalPages(p?.totalPages || 1);
      }
    } finally {
      setFetching(false);
    }
  }, [targetType, targetId, currentPage, size]);

  return {
    // fetching flags
    loading,
    fetching,

    // data
    analyticsCount,
    userStats,
    likes,

    // pagination
    currentPage,
    totalPages,
    size,
    setCurrentPage,
    setSize,

    // filters
    targetType,
    setTargetType,
    targetId,
    setTargetId,

    // actions
    getAnalytics,
    getUserStats,
    getLikesByTarget,
  };
}
