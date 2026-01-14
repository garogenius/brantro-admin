"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table, Badge } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import FilterSummary from "@/components/FilterSummary";
import VettingRequestCard from "./components/VettingRequestCard";
import VettingRequestCardShimmer from "./components/VettingRequestCardShimmer";
import VettingRequestTableShimmer from "./components/VettingRequestTableShimmer";
import VettingRequestFormModal from "./components/VettingRequestFormModal";
import VettingRequestStatusModal from "./components/VettingRequestStatusModal";
import ViewVettingDocumentsModal from "./components/ViewVettingDocumentsModal";
import useVettingRequests from "@/hooks/useVettingRequests";
import { useAuthStore } from "@/store/auth.store";
import { VettingRequestModel } from "@/types/vetting-request.model";
import { formatCurrency } from "@/types/utils";
import { useSearchParams } from "next/navigation";

const STATUS_FILTERS = [
  { label: "All", value: "" },
  { label: "Pending Payment", value: "PENDING_PAYMENT" },
  { label: "Paid", value: "PAID" },
  { label: "Submitted", value: "SUBMITTED" },
  { label: "In Review", value: "IN_REVIEW" },
  { label: "Approved", value: "APPROVED" },
  { label: "Rejected", value: "REJECTED" },
  { label: "Requires Update", value: "REQUIRES_UPDATE" },
  { label: "Cancelled", value: "CANCELLED" },
];

const statusBadgeMap: Record<string, { bg: string; text: string }> = {
  PENDING_PAYMENT: { bg: "#ffc107", text: "#000" },
  PAID: { bg: "#0dcaf0", text: "#000" },
  SUBMITTED: { bg: "#0d6efd", text: "#fff" },
  IN_REVIEW: { bg: "#0dcaf0", text: "#000" },
  APPROVED: { bg: "#198754", text: "#fff" },
  REJECTED: { bg: "#dc3545", text: "#fff" },
  REQUIRES_UPDATE: { bg: "#fd7e14", text: "#fff" },
  CANCELLED: { bg: "#6c757d", text: "#fff" },
};

const VettingRequestList = () => {
  const searchParams = useSearchParams();
  const vettingIdParam = searchParams.get("vettingId");
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";
  const isAdvertiser = user?.role === "ADVERTISER";

  const {
    vettingRequests,
    fetching,
    loading,
    success,
    setSuccess,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
    fetchAdminRequests,
    fetchAdvertiserRequests,
    createRequest,
    updateRequest,
  } = useVettingRequests();

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFormModal, setShowFormModal] = useState(false);
  const [formRequest, setFormRequest] = useState<VettingRequestModel | null>(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusTarget, setStatusTarget] = useState<VettingRequestModel | null>(null);
  const [showDocsModal, setShowDocsModal] = useState(false);
  const [docsTarget, setDocsTarget] = useState<VettingRequestModel | null>(null);

  useEffect(() => {
    if (!vettingIdParam) return;
    const n = Number(vettingIdParam);
    if (Number.isNaN(n)) return;
    setFilter((prev) => ({ ...(prev || {}), vettingId: n } as any));
    setCurrentPage(0);
  }, [vettingIdParam, setFilter, setCurrentPage]);

  const fetchRequests = useMemo(() => {
    return () => {
      if (isAdmin) {
        fetchAdminRequests();
      } else if (isAdvertiser) {
        fetchAdvertiserRequests();
      }
    };
  }, [isAdmin, isAdvertiser, fetchAdminRequests, fetchAdvertiserRequests]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  useEffect(() => {
    if (success) {
      fetchRequests();
      setSuccess(false);
    }
  }, [success, fetchRequests, setSuccess]);

  const handleStatusFilter = (value: string) => {
    if (!value) {
      setFilter(undefined);
    } else {
      setFilter({ status: value });
    }
    setCurrentPage(0);
    fetchRequests();
  };

  const openCreateModal = () => {
    setFormRequest(null);
    setShowFormModal(true);
  };

  const openUpdateModal = (request: VettingRequestModel) => {
    setFormRequest(request);
    setShowFormModal(true);
  };

  const closeFormModal = () => {
    setShowFormModal(false);
    setFormRequest(null);
  };

  const openStatusModal = (request: VettingRequestModel) => {
    setStatusTarget(request);
    setShowStatusModal(true);
  };

  const openDocsModal = (request: VettingRequestModel) => {
    setDocsTarget(request);
    setShowDocsModal(true);
  };

  const handleFormSubmit = async (values: any) => {
    const documents = values.documents
      .filter((doc: any) => doc.title && doc.fileUrl)
      .map((doc: any) => ({
        title: doc.title,
        fileUrl: doc.fileUrl,
        note: doc.note,
      }));

    if (formRequest) {
      const payload = { documents };
      const updated = await updateRequest(formRequest.id, payload);
      if (updated) closeFormModal();
    } else {
      const payload = {
        vettingId: Number(values.vettingId),
        paymentMethod: values.paymentMethod,
        currency: values.currency,
        remark: values.remark,
        documents,
      };
      const created = await createRequest(payload);
      if (created) closeFormModal();
    }
  };

  const handleStatusSubmit = async (values: { status: string; feedback: string }) => {
    if (!statusTarget) return;
    const updated = await updateRequest(statusTarget.id, {
      status: values.status,
      feedback: values.feedback,
    });
    if (updated) {
      setShowStatusModal(false);
      setStatusTarget(null);
    }
  };

  const canAdvertiserEdit = (status?: string) => {
    return Boolean(status && !["APPROVED", "CANCELLED"].includes(status));
  };

  const getStatusBadge = (status?: string) => {
    const key = status || "PENDING_PAYMENT";
    const variant = statusBadgeMap[key] || { bg: "#6c757d", text: "#fff" };
    return (
      <Badge style={{ backgroundColor: variant.bg, color: variant.text }}>
        {key.replace(/_/g, " ")}
      </Badge>
    );
  };

  return (
    <Row>
      <VettingRequestFormModal
        show={showFormModal}
        onHide={closeFormModal}
        initialData={formRequest || undefined}
        onSubmit={handleFormSubmit}
        loading={loading}
        isUpdate={Boolean(formRequest)}
      />

      <VettingRequestStatusModal
        show={showStatusModal}
        onHide={() => {
          setShowStatusModal(false);
          setStatusTarget(null);
        }}
        onSubmit={handleStatusSubmit}
        loading={loading}
        initialStatus={statusTarget?.status}
        initialFeedback={statusTarget?.feedback}
      />

      <ViewVettingDocumentsModal
        show={showDocsModal}
        onHide={() => {
          setShowDocsModal(false);
          setDocsTarget(null);
        }}
        request={docsTarget}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              {isAdmin ? "Vetting Requests" : "My Vetting Requests"}
            </CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search requests..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={fetchRequests}
              />

              <FilterButton
                title="Status"
                options={STATUS_FILTERS}
                onSelect={handleStatusFilter}
              />

              <ButtonGroup aria-label="View mode">
                <Button
                  size="sm"
                  variant="light"
                  className={viewMode === "list" ? "btn-view-mode-list" : ""}
                  onClick={() => setViewMode("list")}
                >
                  List
                </Button>
                <Button
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  style={viewMode === "grid" ? { backgroundColor: "#003380", borderColor: "#003380", color: "#fff" } : {}}
                >
                  Grid
                </Button>
              </ButtonGroup>

              {isAdvertiser && (
                <Button
                  size="sm"
                  onClick={openCreateModal}
                  style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#002966"; e.currentTarget.style.borderColor = "#002966"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#003380"; e.currentTarget.style.borderColor = "#003380"; }}
                >
                  <IconifyIcon icon="bx:plus" className="me-1" /> Create Request
                </Button>
              )}
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && (viewMode === "grid" ? <VettingRequestCardShimmer /> : <VettingRequestTableShimmer />)}

          {!fetching && vettingRequests.length === 0 && (
            <EmptyState title="Vetting Requests" message="No vetting requests found" />
          )}

          {!fetching && vettingRequests.length > 0 && (
            <>
              {viewMode === "grid" ? (
                <div className="row g-3">
                  {vettingRequests.map((request) => (
                    <div key={request.id} className="col-md-6 col-xl-4 d-flex">
                      <VettingRequestCard
                        request={request}
                        onViewDocuments={openDocsModal}
                        onEdit={isAdvertiser && canAdvertiserEdit(request.status) ? openUpdateModal : undefined}
                        onUpdateStatus={isAdmin ? openStatusModal : undefined}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <Card className="shadow-sm">
                  <div className="table-responsive">
                    <Table className="align-middle mb-0 table-hover table-centered">
                      <thead className="bg-light-subtle">
                        <tr>
                          <th>ID</th>
                          <th>Advertiser</th>
                          <th>Plan</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Created At</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vettingRequests.map((request) => (
                          <tr key={request.id}>
                            <td className="fw-medium">#{request.id}</td>
                            <td>{request.advertiser?.name || "Advertiser"}</td>
                            <td>{request.vetting?.title || `Plan ${request.vettingId}`}</td>
                            <td>{formatCurrency(Number(request.amount || request.vetting?.price || 0))}</td>
                            <td>{getStatusBadge(request.status)}</td>
                            <td>
                              {request.createdAt
                                ? new Date(request.createdAt).toLocaleDateString()
                                : "-"}
                            </td>
                            <td>
                              <div className="d-flex gap-2 flex-wrap">
                                <Button
                                  variant="outline-dark"
                                  size="sm"
                                  onClick={() => openDocsModal(request)}
                                >
                                  View Docs
                                </Button>
                                {isAdmin && (
                                  <Button
                                    variant="soft-primary"
                                    size="sm"
                                    onClick={() => openStatusModal(request)}
                                  >
                                    Manage Status
                                  </Button>
                                )}
                                {isAdvertiser && canAdvertiserEdit(request.status) && (
                                  <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() => openUpdateModal(request)}
                                  >
                                    Update
                                  </Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </Card>
              )}
            </>
          )}

          {!fetching && vettingRequests.length > 0 && totalPages > 1 && (
            <div className="mt-3">
              <Pagination
                currentPage={currentPage + 1}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page - 1);
                  fetchRequests();
                }}
              />
            </div>
          )}
        </div>
      </Col>
    </Row>
  );
};

export default VettingRequestList;

