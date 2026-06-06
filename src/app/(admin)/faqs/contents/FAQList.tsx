"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Row, Col, Card, CardHeader, CardTitle, Button } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Pagination from "@/components/Pagination";
import EmptyState from "@/components/EmptyState";
import ConfirmModal from "@/components/ConfirmModal";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import useFaqs from "@/hooks/useFaqs";
import FAQCard from "./components/FAQCard";
import FAQModal from "./components/FAQModal";
import FAQViewModal from "./components/FAQViewModal";
import FAQShimmer from "./components/FAQShimmer";
import { useAuthStore } from "@/store/auth.store";
import FAQEmptyState from "./components/FAQEmptyState";

const FAQList: React.FC = () => {
  const {
    faqs,
    loading,
    fetching,
    getFaqs,
    deleteFaq,
    control,
    reset,
    setFaq,
    addFaq,
    updateFaq,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    success,
    setSuccess,
  } = useFaqs();
  const user = useAuthStore((s) => s.user);

  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [showView, setShowView] = useState(false);
  const [viewIndex, setViewIndex] = useState<number | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    getFaqs();
  }, [getFaqs]);

  useEffect(() => {
    if (success) {
      setShowModal(false);
      getFaqs();
      setSuccess(false);
    }
  }, [success, getFaqs, setSuccess]);

  const handleAddClick = () => {
    setEditingIndex(null);
    setFaq(undefined as any);
    reset({ title: "", description: "" });
    setShowModal(true);
  };

  const handleEditClick = useCallback(
    (idx: number) => {
      const f = faqs[idx];
      setEditingIndex(idx);
      setFaq(f);
      reset({ title: f.title || "", description: f.description || "" });
      setShowModal(true);
    },
    [faqs, reset, setFaq]
  );

  const handleDeleteClick = useCallback(
    (id: number) => {
      setDeleteId(id);
      setShowConfirm(true);
    },
    []
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page - 1);
    getFaqs();
  };

  const isEmpty = !fetching && (!faqs || faqs.length === 0);

  return (
    <>
      <ConfirmModal
        show={showConfirm}
        title="Delete FAQ?"
        message="Are you sure you want to delete this FAQ? This action cannot be undone."
        loading={loading}
        onConfirm={async () => {
          if (deleteId != null) await deleteFaq(deleteId);
          setShowConfirm(false);
          await getFaqs();
        }}
        onCancel={() => setShowConfirm(false)}
      />
      <Row>
        <Col xl={12}>
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">
                All FAQs
              </CardTitle>

              <div className="d-flex flex-wrap gap-2">
                <SearchInput
                  placeholder="Search faqs..."
                  value={search}
                  onChange={(val) => {
                    setSearch(val);
                    setCurrentPage(0);
                  }}
                  onSearch={() => getFaqs()}
                />

                {/* No filter for now to mirror simple schema */}
                {(user?.role === "ADMIN" || user?.role === "SUPER_ADMIN") && (
                  <Button 
                    size="sm" 
                    onClick={handleAddClick}
                    style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                  >
                    <IconifyIcon icon="solar:add-square-bold-duotone" className="me-1" />
                    Add FAQ
                  </Button>
                )}
              </div>
            </CardHeader>
          </Card>

          {fetching && <FAQShimmer />}

          {isEmpty && (
            <FAQEmptyState 
              isAdmin={user?.role === "ADMIN" || user?.role === "SUPER_ADMIN"} 
              onAdd={() => setShowModal(true)} 
            />
          )}

          {!fetching && !isEmpty && (
            <Row className="g-2">
              {faqs.map((f, idx) => (
                <Col key={f.id} xs={12} md={6} lg={4}>
                  <FAQCard
                    faq={f}
                    isAdmin={user?.role === "ADMIN" || user?.role === "SUPER_ADMIN"}
                    onEdit={() => handleEditClick(idx)}
                    onDelete={() => handleDeleteClick(f.id)}
                    onView={() => { setViewIndex(idx); setShowView(true); }}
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

      <FAQModal
        show={showModal}
        isEditing={editingIndex != null}
        onHide={() => setShowModal(false)}
        onSubmit={editingIndex != null ? updateFaq : addFaq}
        loading={loading}
        control={control as any}
      />

      <FAQViewModal
        show={showView}
        onHide={() => setShowView(false)}
        faq={viewIndex != null ? faqs[viewIndex] : undefined}
      />
    </>
  );
};

export default FAQList;
