"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Row, Col, Card, CardHeader, CardTitle, Button } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Pagination from "@/components/Pagination";
import SearchInput from "@/components/SearchInput";
import useMessages from "@/hooks/useMessages";
import MessageCard from "./components/MessageCard";
import MessageShimmer from "./components/MessageShimmer";
import MessageEmptyState from "./components/MessageEmptyState";
import ReplyModal from "./components/ReplyModal";
import MessageViewModal from "./components/MessageViewModal";
import CreateMessageModal from "./components/CreateMessageModal";
import { useAuthStore } from "@/store/auth.store";

const MessagesList: React.FC = () => {
  const {
    messages,
    fetching,
    loading,
    getMessages,
    control,
    reset,
    replyMessage,
    createNewMessage,
    updateMessageStatus,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    success,
    setSuccess,
    setActiveReplyId,
  } = useMessages();

  const user = useAuthStore((s) => s.user);
  const isAdmin = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  const [showReply, setShowReply] = useState(false);
  const [showView, setShowView] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [viewIndex, setViewIndex] = useState<number | null>(null);

  useEffect(() => {
    getMessages();
  }, [getMessages]);

  useEffect(() => {
    if (success) {
      setShowReply(false);
      setShowCreate(false);
      getMessages();
      setSuccess(false);
    }
  }, [success, getMessages, setSuccess]);

  const handleReply = useCallback((id: number, subject?: string) => {
    setActiveReplyId(id);
    reset({ subject: subject || "", message: "" });
    setShowReply(true);
  }, [reset, setActiveReplyId]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page - 1);
    getMessages();
  };

  const isEmpty = !fetching && (!messages || messages.length === 0);

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">All Messages</CardTitle>
              <div className="d-flex flex-wrap gap-2 align-items-center">
                <SearchInput
                  placeholder="Search messages..."
                  value={search}
                  onChange={(val) => { setSearch(val); setCurrentPage(0); }}
                  onSearch={() => getMessages()}
                />
                <Button 
                  style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                  className="d-flex align-items-center gap-2"
                  onClick={() => setShowCreate(true)}
                >
                  <IconifyIcon icon="bx:plus" />
                  New Message
                </Button>
              </div>
            </CardHeader>
          </Card>

          {fetching && <MessageShimmer />}
          {isEmpty && <MessageEmptyState />}

          {!fetching && !isEmpty && (
            <Row className="g-2">
              {messages.map((m, idx) => (
                <Col key={m.id} xs={12} md={6} lg={4}>
                  <MessageCard
                    message={m}
                    onReply={() => handleReply(m.id, m.subject)}
                    onView={() => { setViewIndex(idx); setShowView(true); }}
                    onResolve={isAdmin && m.status !== "RESOLVED" && m.status !== "CLOSED" ? () => updateMessageStatus(m.id) : undefined}
                  />
                </Col>
              ))}
            </Row>
          )}

          {!isEmpty && totalPages > 1 && (
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </Col>
      </Row>

      <ReplyModal
        show={showReply}
        onHide={() => setShowReply(false)}
        onSubmit={replyMessage}
        loading={loading}
        control={control as any}
      />

      <MessageViewModal
        show={showView}
        onHide={() => setShowView(false)}
        message={viewIndex != null ? messages[viewIndex] : undefined}
      />

      <CreateMessageModal 
        show={showCreate}
        onHide={() => setShowCreate(false)}
        onSubmit={(values) => createNewMessage(values)}
        loading={loading}
      />
    </>
  );
};

export default MessagesList;
