"use client";

import { useCallback, useState } from "react";
import { TemplateOrderAPI } from "@/lib/api/template-order.api";
import { toast } from "react-toastify";
import { TemplateOrderModel } from "@/types/template-order.model";
import { Filter } from "@/types/filter.model";

export default function useTemplateOrders(initialFilter?: Filter) {
    const [templateOrders, setTemplateOrders] = useState<TemplateOrderModel[]>([]);
    const [templateOrder, setTemplateOrder] = useState<TemplateOrderModel | undefined>(undefined);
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
            const response = search
                ? await TemplateOrderAPI.search({ q: search, page: currentPage, size: limit, ...filter })
                : filter?.templateId
                    ? await TemplateOrderAPI.getByTemplate(filter.templateId, { page: currentPage, size: limit, ...filter })
                    : await TemplateOrderAPI.getAll({ page: currentPage, size: limit, ...filter });

            if (response?.success) {
                setTemplateOrders((response.payload as any)?.page || []);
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
            const response = search
                ? await TemplateOrderAPI.search({ q: search, page: currentPage, size: limit, ...filter })
                : await TemplateOrderAPI.getMine({ page: currentPage, size: limit, ...filter });

            if (response?.success) {
                setTemplateOrders((response.payload as any)?.page || []);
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
            const response = await TemplateOrderAPI.getOne(id);
            if (response?.success) {
                setTemplateOrder(response.payload as any);
            }
        } catch (err: any) {
            console.error("Fetch error", err.message);
        } finally {
            setFetching(false);
        }
    }, []);

    const confirmPayment = useCallback(async (id: number, onSuccess?: () => void) => {
        try {
            setLoading(true);
            const res = await TemplateOrderAPI.confirmPayment(id);
            if (res.success) {
                toast.success("Payment confirmed successfully!");
                // Refresh order details if viewing a single order
                await getOrderById(id);
                // Call the success callback to refresh the list if provided
                if (onSuccess) {
                    onSuccess();
                }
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
        templateOrders,
        templateOrder,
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
