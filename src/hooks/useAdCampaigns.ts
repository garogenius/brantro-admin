"use client";

import { useCallback, useState } from "react";
import { AdCampaignAPI } from "@/lib/api/ad-campaign.api";
import { toast } from "react-toastify";
import { AdCampaignModel } from "@/types/ad-campaign.model";
import { Filter } from "@/types/filter.model";

export default function useAdCampaigns(initialFilter?: Filter) {
    const [adCampaigns, setAdCampaigns] = useState<AdCampaignModel[]>([]);
    const [adCampaign, setAdCampaign] = useState<AdCampaignModel | undefined>(undefined);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
    const limit = 10;

    const getAllCampaigns = useCallback(async () => {
        try {
            setFetching(true);
            const response = search
                ? await AdCampaignAPI.search({ q: search, page: currentPage, size: limit, ...filter })
                : await AdCampaignAPI.getAll({ page: currentPage, size: limit, ...filter });

            if (response?.success) {
                setAdCampaigns((response.payload as any)?.page || []);
                setTotalPages((response.payload as any)?.totalPages || 1);
            }
        } catch (err: any) {
            console.error("Fetch error", err.message);
        } finally {
            setFetching(false);
        }
    }, [currentPage, search, filter]);

    const getMyCampaigns = useCallback(async () => {
        try {
            setFetching(true);
            const response = search
                ? await AdCampaignAPI.search({ q: search, page: currentPage, size: limit, ...filter })
                : await AdCampaignAPI.getMine({ page: currentPage, size: limit, ...filter });

            if (response?.success) {
                setAdCampaigns((response.payload as any)?.page || []);
                setTotalPages((response.payload as any)?.totalPages || 1);
            }
        } catch (err: any) {
            console.error("Fetch error", err.message);
        } finally {
            setFetching(false);
        }
    }, [currentPage, search, filter]);

    const getCampaignById = useCallback(async (id: number) => {
        try {
            setFetching(true);
            const response = await AdCampaignAPI.getOne(id);
            if (response?.success) {
                setAdCampaign(response.payload as any);
            }
        } catch (err: any) {
            console.error("Fetch error", err.message);
        } finally {
            setFetching(false);
        }
    }, []);

    const createCampaign = useCallback(async (payload: any) => {
        try {
            setLoading(true);
            const res = await AdCampaignAPI.create(payload);
            if (res.success) {
                toast.success("Campaign created successfully!");
                return res.payload;
            } else {
                toast.error(res.message || "Unable to create campaign");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, []);

    const pauseCampaign = useCallback(async (id: number, reason?: string, onSuccess?: () => void) => {
        try {
            setLoading(true);
            const res = await AdCampaignAPI.pause(id, reason ? { reason } : undefined);
            if (res.success) {
                toast.success("Campaign paused successfully!");
                await getCampaignById(id);
                if (onSuccess) onSuccess();
            } else {
                toast.error(res.message || "Unable to pause campaign");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [getCampaignById]);

    const resumeCampaign = useCallback(async (id: number, onSuccess?: () => void) => {
        try {
            setLoading(true);
            const res = await AdCampaignAPI.resume(id);
            if (res.success) {
                toast.success("Campaign resumed successfully!");
                await getCampaignById(id);
                if (onSuccess) onSuccess();
            } else {
                toast.error(res.message || "Unable to resume campaign");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [getCampaignById]);

    const cancelCampaign = useCallback(async (id: number, reason?: string, onSuccess?: () => void) => {
        try {
            setLoading(true);
            const res = await AdCampaignAPI.cancel(id);
            if (res.success) {
                toast.success("Campaign cancelled successfully!");
                await getCampaignById(id);
                if (onSuccess) onSuccess();
            } else {
                toast.error(res.message || "Unable to cancel campaign");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [getCampaignById]);

    const adminCancelCampaign = useCallback(async (id: number, reason: string, refund: boolean, onSuccess?: () => void) => {
        try {
            setLoading(true);
            const res = await AdCampaignAPI.adminCancel(id, { reason, refund });
            if (res.success) {
                toast.success("Campaign cancelled by admin successfully!");
                await getCampaignById(id);
                if (onSuccess) onSuccess();
            } else {
                toast.error(res.message || "Unable to cancel campaign");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [getCampaignById]);

    const approveCampaign = useCallback(async (id: number, onSuccess?: () => void) => {
        try {
            setLoading(true);
            const res = await AdCampaignAPI.approve(id);
            if (res.success) {
                toast.success("Campaign approved successfully!");
                await getCampaignById(id);
                if (onSuccess) onSuccess();
            } else {
                toast.error(res.message || "Unable to approve campaign");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [getCampaignById]);

    const rejectCampaign = useCallback(async (id: number, reason: string, onSuccess?: () => void) => {
        try {
            setLoading(true);
            const res = await AdCampaignAPI.reject(id, { reason });
            if (res.success) {
                toast.success("Campaign rejected successfully!");
                await getCampaignById(id);
                if (onSuccess) onSuccess();
            } else {
                toast.error(res.message || "Unable to reject campaign");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [getCampaignById]);

    return {
        adCampaigns,
        adCampaign,
        loading,
        fetching,
        currentPage,
        totalPages,
        setCurrentPage,
        search,
        setSearch,
        filter,
        setFilter,
        getAllCampaigns,
        getMyCampaigns,
        getCampaignById,
        createCampaign,
        pauseCampaign,
        resumeCampaign,
        cancelCampaign,
        adminCancelCampaign,
        approveCampaign,
        rejectCampaign,
    };
}
