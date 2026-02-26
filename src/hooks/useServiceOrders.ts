"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ServiceOrderAPI } from "@/lib/api/service-order.api";
import { toast } from "react-toastify";
import { Filter } from "@/types/filter.model";
import { ServiceOrderModel } from "@/types/service-order.model";
import {
  submitRequirementsSchema,
  submitDeliverySchema,
  completeOrderSchema,
  SubmitRequirementsSchemaType,
  SubmitDeliverySchemaType,
  CompleteOrderSchemaType,
} from "@/lib/validators/service-order.schema";

export default function useServiceOrders(initialFilter?: Filter) {
  const [serviceOrders, setServiceOrders] = useState<ServiceOrderModel[]>([]);
  const [serviceOrder, setServiceOrder] = useState<ServiceOrderModel | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter | undefined>(initialFilter);
  const limit = 20;

  // Form for submitting requirements
  const requirementsForm = useForm<SubmitRequirementsSchemaType>({
    resolver: zodResolver(submitRequirementsSchema),
    defaultValues: {
      requirements: [{ title: "", value: "" }],
      requirementsNote: "",
    },
  });

  // Form for submitting delivery
  const deliveryForm = useForm<SubmitDeliverySchemaType>({
    resolver: zodResolver(submitDeliverySchema),
    defaultValues: {
      status: "SUBMITTED",
      submittedFileUrl: "",
      creatorFeedback: "",
    },
  });

  // Form for completing order
  const completeForm = useForm<CompleteOrderSchemaType>({
    resolver: zodResolver(completeOrderSchema),
    defaultValues: {
      status: "COMPLETED",
      advertiserFeedback: "",
    },
  });

  // Get all orders (Admin)
  const getAllOrders = useCallback(async () => {
    try {
      setFetching(true);
      const status = filter?.status as string | undefined;
      const serviceId = filter?.serviceId as number | undefined;

      const response = search
        ? await ServiceOrderAPI.search({ q: search, page: currentPage, size: limit, filter })
        : serviceId
          ? await ServiceOrderAPI.getByService(serviceId, { page: currentPage, size: limit, status })
          : await ServiceOrderAPI.getAll({ page: currentPage, size: limit, status });

      if (response?.success) {
        setServiceOrders((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  // Get my orders (Buyer)
  const getMyOrders = useCallback(async () => {
    try {
      setFetching(true);
      const status = filter?.status as string | undefined;
      const serviceId = filter?.serviceId as number | undefined;

      const response = search
        ? await ServiceOrderAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await ServiceOrderAPI.getMine({ page: currentPage, size: limit, status, serviceId });

      if (response?.success) {
        setServiceOrders((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  // Get creator orders
  const getCreatorOrders = useCallback(async () => {
    try {
      setFetching(true);
      const status = filter?.status as string | undefined;
      const serviceId = filter?.serviceId as number | undefined;

      const response = search
        ? await ServiceOrderAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await ServiceOrderAPI.getCreatorOrders({ page: currentPage, size: limit, status, serviceId });

      if (response?.success) {
        setServiceOrders((response.payload as any)?.page || []);
        setTotalPages((response.payload as any)?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search, filter]);

  // Get order by ID
  const getOrderById = useCallback(async (id: number) => {
    try {
      setFetching(true);
      const response = await ServiceOrderAPI.getOne(id);
      if (response?.success) {
        setServiceOrder(response.payload as any);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, []);

  // Submit requirements (Buyer)
  const submitRequirements = useCallback(
    async (id: number, values: SubmitRequirementsSchemaType) => {
      try {
        setLoading(true);
        const res = await ServiceOrderAPI.submitRequirements(id, values);
        if (res.success) {
          toast.success("Requirements submitted successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to submit requirements");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById]
  );

  // Submit delivery (Creator)
  const submitDelivery = useCallback(
    async (id: number, values: SubmitDeliverySchemaType) => {
      try {
        setLoading(true);
        const res = await ServiceOrderAPI.submitDelivery(id, values);
        if (res.success) {
          toast.success("Delivery submitted successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to submit delivery");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById]
  );

  // Complete order (Buyer)
  const completeOrder = useCallback(
    async (id: number, values: CompleteOrderSchemaType) => {
      try {
        setLoading(true);
        const res = await ServiceOrderAPI.completeOrder(id, values);
        if (res.success) {
          toast.success("Order completed successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to complete order");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById]
  );

  return {
    serviceOrders,
    serviceOrder,
    setServiceOrder,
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
    getAllOrders,
    getMyOrders,
    getCreatorOrders,
    getOrderById,
    submitRequirements,
    submitDelivery,
    completeOrder,
    requirementsForm: {
      control: requirementsForm.control,
      handleSubmit: requirementsForm.handleSubmit,
      reset: requirementsForm.reset,
      getValues: requirementsForm.getValues,
      setValue: requirementsForm.setValue,
    },
    deliveryForm: {
      control: deliveryForm.control,
      handleSubmit: deliveryForm.handleSubmit,
      reset: deliveryForm.reset,
      setValue: deliveryForm.setValue,
      getValues: deliveryForm.getValues,
    },
    completeForm: {
      control: completeForm.control,
      handleSubmit: completeForm.handleSubmit,
      reset: completeForm.reset,
      getValues: completeForm.getValues,
      setValue: completeForm.setValue,
    },
  };
}

