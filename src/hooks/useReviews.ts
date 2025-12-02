"use client";

import { useCallback, useState } from "react";
import { ReviewAPI } from "@/lib/api/review.api";
import { ReviewAnalyticsPayload, ReviewModel, ReviewTargetType } from "@/types/review.model";

export default function useReviews() {
  const [fetching, setFetching] = useState(false);
  const [loading, setLoading] = useState(false);

  const [analytics, setAnalytics] = useState<ReviewAnalyticsPayload | null>(null);
  const [reviews, setReviews] = useState<ReviewModel[]>([]);
  const [currentPage, setCurrentPage] = useState(0); // 0-based
  const [totalPages, setTotalPages] = useState(1);
  const [size, setSize] = useState(10);
  const [search, setSearch] = useState("");

  const getAnalytics = useCallback(async (params: { targetType: ReviewTargetType; targetId: number }) => {
    try {
      setFetching(true);
      const res = await ReviewAPI.analytics(params);
      if (res?.success) setAnalytics(res.payload as any);
    } catch (err: any) {
      console.error('Review analytics error:', err?.message || err);
    } finally {
      setFetching(false);
    }
  }, []);

  const getByTarget = useCallback(async (params: { targetType: ReviewTargetType; targetId: number; page?: number; size?: number; q?: string }) => {
    try {
      setFetching(true);
      const page = params.page ?? currentPage;
      const s = params.size ?? size;

      let res;
      if (params.q && params.q.trim().length > 0) {
        res = await ReviewAPI.search({ q: params.q, page, size: s, targetType: params.targetType, targetId: params.targetId });
      } else {
        res = await ReviewAPI.byTarget({ targetType: params.targetType, targetId: params.targetId, page, size: s });
      }

      if (res?.success) {
        const p: any = res.payload;
        const raw: any[] = p?.page || p?.data || [];
        const normalized = raw.map((r: any) => {
          const user = r.user || r.reviewedBy || null;
          const comment = r.comment ?? r.reviewText ?? null;
          return {
            ...r,
            user,
            comment,
          } as ReviewModel as any;
        });
        const filtered = normalized.filter((r: any) => {
          const tType = String(r.targetType || '').toUpperCase();
          const reqType = String(params.targetType || '').toUpperCase();
          const tId = Number(r.targetId);
          const reqId = Number(params.targetId);
          return tType === reqType && tId === reqId;
        });
        setReviews(filtered);
        setTotalPages(p?.totalPages || 1);
      }
    } catch (err: any) {
      console.error('Reviews fetch error:', err?.message || err);
    } finally {
      setFetching(false);
    }
  }, [currentPage, size]);

  return {
    // data
    analytics,
    reviews,

    // fetch state
    fetching,
    loading,

    // pagination / filters
    currentPage,
    totalPages,
    size,
    setCurrentPage,
    setSize,
    search,
    setSearch,

    // actions
    getAnalytics,
    getByTarget,
  };
}
