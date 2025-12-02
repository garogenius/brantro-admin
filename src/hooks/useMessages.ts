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

  return {
    // form
    control,
    reset,
    setValue,
    getValues,

    // actions
    getMessages,
    replyMessage,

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
