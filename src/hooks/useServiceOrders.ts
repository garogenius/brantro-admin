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
  submitItemRequirementsSchema,
  submitDecisionSchema,
  updateProgressSchema,
  submitItemDeliverySchema,
  SubmitRequirementsSchemaType,
  SubmitDeliverySchemaType,
  CompleteOrderSchemaType,
  SubmitItemRequirementsSchemaType,
  SubmitDecisionSchemaType,
  UpdateProgressSchemaType,
  SubmitItemDeliverySchemaType,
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

  // Form for submitting requirements (Old schema format)
  const requirementsForm = useForm<SubmitRequirementsSchemaType>({
    resolver: zodResolver(submitRequirementsSchema),
    defaultValues: {
      requirements: [{ title: "", value: "" }],
      requirementsNote: "",
    },
  });

  // Form for submitting item requirements (New schema format)
  const itemRequirementsForm = useForm<SubmitItemRequirementsSchemaType>({
    resolver: zodResolver(submitItemRequirementsSchema),
    defaultValues: {
      description: "",
      links: [],
      files: [],
    },
  });

  // Form for submitting delivery (Old schema format)
  const deliveryForm = useForm<SubmitDeliverySchemaType>({
    resolver: zodResolver(submitDeliverySchema),
    defaultValues: {
      status: "SUBMITTED",
      submittedFileUrl: "",
      creatorFeedback: "",
    },
  });

  // Form for submitting item delivery (New schema format)
  const itemDeliveryForm = useForm<SubmitItemDeliverySchemaType>({
    resolver: zodResolver(submitItemDeliverySchema),
    defaultValues: {
      feedback: "",
      attachments: [],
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

  // Form for item decision
  const decisionForm = useForm<SubmitDecisionSchemaType>({
    resolver: zodResolver(submitDecisionSchema),
    defaultValues: {
      status: {},
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      remark: "",
    },
  });

  // Form for item progress
  const progressForm = useForm<UpdateProgressSchemaType>({
    resolver: zodResolver(updateProgressSchema),
    defaultValues: {
      remark: "",
      percent: 0,
    },
  });

  // Helper to resolve whether passed ID is orderId or itemId
  const resolveItemId = useCallback(
    (idOrItemId: number): number => {
      if (serviceOrder && serviceOrder.id === idOrItemId && serviceOrder.items && serviceOrder.items.length > 0) {
        return serviceOrder.items[0].id;
      }
      const foundOrder = serviceOrders.find((o) => o.id === idOrItemId);
      if (foundOrder && foundOrder.items && foundOrder.items.length > 0) {
        return foundOrder.items[0].id;
      }
      return idOrItemId;
    },
    [serviceOrder, serviceOrders]
  );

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
        setServiceOrders((response.payload as any)?.page || (response.payload as any)?.items || (Array.isArray(response.payload) ? response.payload : []));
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

      const response = search
        ? await ServiceOrderAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await ServiceOrderAPI.getMine({ page: currentPage, size: limit, status });

      if (response?.success) {
        setServiceOrders((response.payload as any)?.page || (response.payload as any)?.items || (Array.isArray(response.payload) ? response.payload : []));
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

      const response = search
        ? await ServiceOrderAPI.search({ q: search, page: currentPage, size: limit, filter })
        : await ServiceOrderAPI.getCreatorOrders({ page: currentPage, size: limit, status });

      if (response?.success) {
        setServiceOrders((response.payload as any)?.page || (response.payload as any)?.items || (Array.isArray(response.payload) ? response.payload : []));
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

  // Create order
  const createOrder = useCallback(
    async (payload: any) => {
      try {
        setLoading(true);
        const res = await ServiceOrderAPI.create(payload);
        if (res.success) {
          toast.success("Order created successfully!");
          setSuccess(true);
        } else {
          toast.error(res.message || "Unable to create order");
        }
        return res;
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
        return { success: false, message: err.message };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Confirm payment
  const confirmPayment = useCallback(
    async (orderId: number) => {
      try {
        setLoading(true);
        const res = await ServiceOrderAPI.confirmPayment(orderId);
        if (res.success) {
          toast.success("Payment confirmed successfully!");
          setSuccess(true);
          await getOrderById(orderId);
        } else {
          toast.error(res.message || "Unable to confirm payment");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById]
  );

  // Submit requirements (Buyer)
  const submitRequirements = useCallback(
    async (id: number, values: any) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.submitRequirements(targetId, values);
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
    [getOrderById, resolveItemId]
  );

  // Submit item decision
  const submitDecision = useCallback(
    async (id: number, values: SubmitDecisionSchemaType | any) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.submitDecision(targetId, values);
        if (res.success) {
          toast.success("Decision updated successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to update decision");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById, resolveItemId]
  );

  // Cancel item
  const cancelItem = useCallback(
    async (id: number, payload: any = {}) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.cancelItem(targetId, payload);
        if (res.success) {
          toast.success("Order item cancelled successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to cancel item");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById, resolveItemId]
  );

  // Update progress
  const updateProgress = useCallback(
    async (id: number, values: UpdateProgressSchemaType | any) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.updateProgress(targetId, values);
        if (res.success) {
          toast.success("Progress updated successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to update progress");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById, resolveItemId]
  );

  // Submit delivery (Creator)
  const submitDelivery = useCallback(
    async (id: number, values: any) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.submitDelivery(targetId, values);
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
    [getOrderById, resolveItemId]
  );

  // Complete order (Approve Item)
  const completeOrder = useCallback(
    async (id: number, values: any = {}) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.completeOrder(targetId, values);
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
    [getOrderById, resolveItemId]
  );

  // Request Revision
  const requestRevision = useCallback(
    async (id: number, values: any = {}) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.requestRevision(targetId, values);
        if (res.success) {
          toast.success("Revision requested successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to request revision");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById, resolveItemId]
  );

  // Approve Item explicitly
  const approveItem = useCallback(
    async (id: number, values: any = {}) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.approveItem(targetId, values);
        if (res.success) {
          toast.success("Item approved successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to approve item");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById, resolveItemId]
  );

  // Reject Item explicitly
  const rejectItem = useCallback(
    async (id: number, values: any = {}) => {
      try {
        setLoading(true);
        const targetId = resolveItemId(id);
        const res = await ServiceOrderAPI.rejectItem(targetId, values);
        if (res.success) {
          toast.success("Item rejected successfully!");
          setSuccess(true);
          await getOrderById(id);
        } else {
          toast.error(res.message || "Unable to reject item");
        }
      } catch (err: any) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
    [getOrderById, resolveItemId]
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
    createOrder,
    confirmPayment,
    submitRequirements,
    submitItemRequirements: submitRequirements,
    submitDelivery,
    submitItemDelivery: submitDelivery,
    completeOrder,
    requestRevision,
    submitDecision,
    submitItemDecision: submitDecision,
    updateProgress,
    updateItemProgress: updateProgress,
    cancelItem,
    approveItem,
    rejectItem,
    requirementsForm: {
      control: requirementsForm.control,
      handleSubmit: requirementsForm.handleSubmit,
      reset: requirementsForm.reset,
      getValues: requirementsForm.getValues,
      setValue: requirementsForm.setValue,
    },
    itemRequirementsForm: {
      control: itemRequirementsForm.control,
      handleSubmit: itemRequirementsForm.handleSubmit,
      reset: itemRequirementsForm.reset,
      getValues: itemRequirementsForm.getValues,
      setValue: itemRequirementsForm.setValue,
    },
    deliveryForm: {
      control: deliveryForm.control,
      handleSubmit: deliveryForm.handleSubmit,
      reset: deliveryForm.reset,
      setValue: deliveryForm.setValue,
      getValues: deliveryForm.getValues,
    },
    itemDeliveryForm: {
      control: itemDeliveryForm.control,
      handleSubmit: itemDeliveryForm.handleSubmit,
      reset: itemDeliveryForm.reset,
      setValue: itemDeliveryForm.setValue,
      getValues: itemDeliveryForm.getValues,
    },
    completeForm: {
      control: completeForm.control,
      handleSubmit: completeForm.handleSubmit,
      reset: completeForm.reset,
      getValues: completeForm.getValues,
      setValue: completeForm.setValue,
    },
    decisionForm: {
      control: decisionForm.control,
      handleSubmit: decisionForm.handleSubmit,
      reset: decisionForm.reset,
      getValues: decisionForm.getValues,
      setValue: decisionForm.setValue,
    },
    progressForm: {
      control: progressForm.control,
      handleSubmit: progressForm.handleSubmit,
      reset: progressForm.reset,
      getValues: progressForm.getValues,
      setValue: progressForm.setValue,
    },
  };
}
