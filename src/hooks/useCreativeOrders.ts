"use client";

import { useCallback, useState } from "react";
import { CreativeOrderAPI } from "@/lib/api/creative-order.api";
import { toast } from "react-toastify";
import { CreativeOrderModel } from "@/types/creative-order.model";
import { Filter } from "@/types/filter.model";

export default function useCreativeOrders(initialFilter?: Filter) {
    const [creativeOrders, setCreativeOrders] = useState<CreativeOrderModel[]>([]);
    const [creativeOrder, setCreativeOrder] = useState<CreativeOrderModel | undefined>(undefined);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
    const limit = 10;

    const getAllOrders = useCallback(async () => {
        try {
            setFetching(true);
            const status = filter?.status as string | undefined;
            const creativeId = filter?.creativeId as number | undefined;

            const response = search
                ? await CreativeOrderAPI.search({ q: search, page: currentPage, size: limit })
                : creativeId
                    ? await CreativeOrderAPI.getByCreative(creativeId, { page: currentPage, size: limit, status })
                    : await CreativeOrderAPI.getAll({ page: currentPage, size: limit, status });

            if (response?.success) {
                setCreativeOrders((response.payload as any)?.page || []);
                setTotalPages((response.payload as any)?.totalPages || 1);
            }
        } catch (err: any) {
            console.error("Fetch error", err.message);
        } finally {
            setFetching(false);
        }
    }, [currentPage, search, filter]);

    const getMyOrders = useCallback(async () => {
        try {
            setFetching(true);
            const status = filter?.status as string | undefined;
            const creativeId = filter?.creativeId as number | undefined;

            const response = search
                ? await CreativeOrderAPI.search({ q: search, page: currentPage, size: limit })
                : await CreativeOrderAPI.getMine({ page: currentPage, size: limit, status, creativeId });

            if (response?.success) {
                setCreativeOrders((response.payload as any)?.page || []);
                setTotalPages((response.payload as any)?.totalPages || 1);
            }
        } catch (err: any) {
            console.error("Fetch error", err.message);
        } finally {
            setFetching(false);
        }
    }, [currentPage, search, filter]);

    const getOrderById = useCallback(async (id: number) => {
        try {
            setFetching(true);
            const response = await CreativeOrderAPI.getOne(id);
            if (response?.success) {
                setCreativeOrder(response.payload as any);
            }
        } catch (err: any) {
            console.error("Fetch error", err.message);
        } finally {
            setFetching(false);
        }
    }, []);

    const confirmPayment = useCallback(async (id: number) => {
        try {
            setLoading(true);
            const res = await CreativeOrderAPI.confirmPayment(id);
            if (res.success) {
                toast.success("Payment confirmed successfully!");
                await getOrderById(id);
            } else {
                toast.error(res.message || "Unable to confirm payment");
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [getOrderById]);

    return {
        creativeOrders,
        creativeOrder,
        loading,
        fetching,
        currentPage,
        totalPages,
        setCurrentPage,
        search,
        setSearch,
        filter,
        setFilter,
        getAllOrders,
        getMyOrders,
        getOrderById,
        confirmPayment,
    };
}
