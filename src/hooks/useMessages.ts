"use client";

import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { ContactMessage } from "@/types/message.model";
import { MessageAPI } from "@/lib/api/message.api";
import { MessageReplySchemaType, messageReplySchema } from "@/lib/validators/message-reply.schema";

export default function useMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [message, setMessage] = useState<ContactMessage>();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [success, setSuccess] = useState(false);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [activeReplyId, setActiveReplyId] = useState<number | null>(null);
  const limit = 20;

  const { control, handleSubmit, reset, setValue, getValues } = useForm<MessageReplySchemaType>({
    resolver: zodResolver(messageReplySchema),
    defaultValues: { subject: "", message: "" },
  });

  const getMessages = useCallback(async () => {
    try {
      setFetching(true);
      const response = search
        ? await MessageAPI.search({ page: currentPage, limit, q: search })
        : await MessageAPI.list({ page: currentPage, limit });

      if (response.success) {
        const payload: any = response.payload;
        setMessages(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
      }
    } catch (err: any) {
      console.error("Fetch error", err.message);
    } finally {
      setFetching(false);
    }
  }, [currentPage, search]);

  const replyMessage = handleSubmit(async (values: MessageReplySchemaType) => {
    try {
      if (activeReplyId == null) return toast.error("No message selected");
      setLoading(true);
      const response = await MessageAPI.reply(activeReplyId, values);
      if (response.success) {
        toast.success("Reply sent!");
        setSuccess(true);
        reset();
      } else {
        toast.error(response.message || "Unable to send reply");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  const createMessage = handleSubmit(async (values: MessageReplySchemaType) => {
    // This will be overridden by the actual create message form hook. 
    // Wait, let's keep useMessages clean or add a separate form for creation.
    // Actually we can just expose a generic create function, and let the component handle the form.
  });

  const createNewMessage = async (values: any, onSuccess?: () => void) => {
    try {
      setLoading(true);
      const response = await MessageAPI.create(values);
      if (response.success) {
        toast.success("Message sent successfully!");
        setSuccess(true);
        if (onSuccess) onSuccess();
      } else {
        toast.error(response.message || "Unable to send message");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const updateMessageStatus = async (id: number) => {
    try {
      setLoading(true);
      const response = await MessageAPI.updateStatus(id);
      if (response.success) {
        toast.success("Message status updated!");
        setSuccess(true);
      } else {
        toast.error(response.message || "Unable to update status");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return {
    // form
    control,
    reset,
    setValue,
    getValues,

    // actions
    getMessages,
    replyMessage,
    createNewMessage,
    updateMessageStatus,

    // state
    loading,
    fetching,
    success,
    setSuccess,
    messages,
    message,
    setMessage,
    activeReplyId,
    setActiveReplyId,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
  };
}
