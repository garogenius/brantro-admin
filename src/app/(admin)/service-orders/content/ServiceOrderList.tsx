"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table, Badge, Dropdown } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import useServiceOrders from "@/hooks/useServiceOrders";
import ServiceOrderCard from "./components/ServiceOrderCard";
import ServiceOrderCardShimmer from "./components/ServiceOrderCardShimmer";
import FilterSummary from "@/components/FilterSummary";
import { formatCurrency, formatUrl } from "@/types/utils";
import Image from "next/image";
import Link from "next/link";
import SubmitRequirementsModal from "./components/SubmitRequirementsModal";
import SubmitDeliveryModal from "./components/SubmitDeliveryModal";
import CompleteOrderModal from "./components/CompleteOrderModal";
import DecisionModal from "./components/DecisionModal";
import ProgressModal from "./components/ProgressModal";

interface ServiceOrderListProps {
  mode?: "admin" | "buyer" | "creator";
}

const ServiceOrderList = ({ mode: propMode }: ServiceOrderListProps) => {
  const { user } = useAuthStore();
  const mode = propMode || (user?.role === "SUPER_ADMIN" || user?.role === "ADMIN" ? "admin" : user?.role === "CREATOR" ? "creator" : "buyer");
  const searchParams = useSearchParams();
  const serviceId = searchParams.get("serviceId");
  const serviceName = searchParams.get("serviceName");
  const {
    serviceOrders,
    fetching,
    loading,
    getAllOrders,
    getMyOrders,
    getCreatorOrders,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
    success,
    setSuccess,
    itemRequirementsForm,
    itemDeliveryForm,
    completeForm,
    decisionForm,
    progressForm,
    submitRequirements,
    submitDelivery,
    completeOrder,
    submitDecision,
    updateProgress,
  } = useServiceOrders(serviceId && !isNaN(Number(serviceId)) ? { serviceId: Number(serviceId) } : undefined);

  const router = useRouter();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showRequirementsModal, setShowRequirementsModal] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);



  useEffect(() => {
    if (mode === "admin") {
      getAllOrders();
    } else if (mode === "buyer") {
      getMyOrders();
    } else {
      getCreatorOrders();
    }
  }, [mode, getAllOrders, getMyOrders, getCreatorOrders]);

  useEffect(() => {
    if (success) {
      if (mode === "admin") {
        getAllOrders();
      } else if (mode === "buyer") {
        getMyOrders();
      } else {
        getCreatorOrders();
      }
      setSuccess(false);
      setShowRequirementsModal(false);
      setShowDeliveryModal(false);
      setShowCompleteModal(false);
      setShowDecisionModal(false);
      setShowProgressModal(false);
      setSelectedOrderId(null);
    }
  }, [success, mode, getAllOrders, getMyOrders, getCreatorOrders, setSuccess]);

  const handlePageChange = (page: number) => {
    if (page < 0 || page >= totalPages) return;
    setCurrentPage(page);
    if (mode === "admin") {
      getAllOrders();
    } else if (mode === "buyer") {
      getMyOrders();
    } else {
      getCreatorOrders();
    }
  };

  const handleSubmitRequirements = async (values: any) => {
    if (!selectedOrderId) return;
    await submitRequirements(selectedOrderId, values);
  };

  const handleSubmitDelivery = async (values: any) => {
    if (!selectedOrderId) return;
    await submitDelivery(selectedOrderId, values);
  };

  const handleCompleteOrder = async (values: any) => {
    if (!selectedOrderId) return;
    await completeOrder(selectedOrderId, values);
  };

  const handleSubmitDecision = async (values: any) => {
    if (!selectedOrderId) return;
    await submitDecision(selectedOrderId, { ...values, status: "ACCEPTED" });
  };

  const handleUpdateProgress = async (values: any) => {
    if (!selectedOrderId) return;
    await updateProgress(selectedOrderId, values);
  };

  const handleRejectOrder = async (id: number) => {
    if (!window.confirm("Are you sure you want to decline this order?")) return;
    await submitDecision(id, { status: "REJECTED" });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
      case "SUBMITTED":
        return <Badge bg="info">Submitted</Badge>;
      case "COMPLETED":
        return <Badge bg="success">Completed</Badge>;
      case "CANCELLED":
        return <Badge bg="danger">Cancelled</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getTitle = () => {
    if (mode === "admin") return "All Service Orders";
    if (mode === "buyer") return "My Service Orders";
    return "Creator Orders";
  };

  return (
    <Row>
      <SubmitRequirementsModal
        show={showRequirementsModal}
        onHide={() => {
          setShowRequirementsModal(false);
          setSelectedOrderId(null);
          itemRequirementsForm.reset();
        }}
        onSubmit={handleSubmitRequirements}
        loading={loading}
        control={itemRequirementsForm.control}
        handleSubmit={itemRequirementsForm.handleSubmit}
        getValues={itemRequirementsForm.getValues}
        setValue={itemRequirementsForm.setValue}
      />

      <SubmitDeliveryModal
        show={showDeliveryModal}
        onHide={() => {
          setShowDeliveryModal(false);
          setSelectedOrderId(null);
          itemDeliveryForm.reset();
        }}
        onSubmit={handleSubmitDelivery}
        loading={loading}
        control={itemDeliveryForm.control}
        handleSubmit={itemDeliveryForm.handleSubmit}
        getValues={itemDeliveryForm.getValues}
        setValue={itemDeliveryForm.setValue}
      />

      <CompleteOrderModal
        show={showCompleteModal}
        onHide={() => {
          setShowCompleteModal(false);
          setSelectedOrderId(null);
          completeForm.reset();
        }}
        onSubmit={handleCompleteOrder}
        loading={loading}
        control={completeForm.control}
        handleSubmit={completeForm.handleSubmit}
      />

      <DecisionModal
        show={showDecisionModal}
        onHide={() => {
          setShowDecisionModal(false);
          setSelectedOrderId(null);
          decisionForm.reset();
        }}
        onSubmit={handleSubmitDecision}
        loading={loading}
        control={decisionForm.control}
        handleSubmit={decisionForm.handleSubmit}
      />

      <ProgressModal
        show={showProgressModal}
        onHide={() => {
          setShowProgressModal(false);
          setSelectedOrderId(null);
          progressForm.reset();
        }}
        onSubmit={handleUpdateProgress}
        loading={loading}
        control={progressForm.control}
        handleSubmit={progressForm.handleSubmit}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              {serviceName ? `Orders for ${serviceName}` : serviceId ? `Service Orders (Service #${serviceId})` : getTitle()}
            </CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search orders..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => {
                  if (mode === "admin") getAllOrders();
                  else if (mode === "buyer") getMyOrders();
                  else getCreatorOrders();
                }}
              />

              <FilterButton
                title="Status"
                options={[
                  { label: "All", value: "" },
                  { label: "Pending", value: "PENDING" },
                  { label: "Submitted", value: "SUBMITTED" },
                  { label: "Completed", value: "COMPLETED" },
                  { label: "Cancelled", value: "CANCELLED" },
                ]}
                onSelect={(v) => {
                  setFilter(prev => ({ ...prev, status: v.toString() }));
                  setCurrentPage(0);
                  if (mode === "admin") getAllOrders();
                  else if (mode === "buyer") getMyOrders();
                  else getCreatorOrders();
                }}
              />

              <ButtonGroup aria-label="View mode">
                <Button
                  size="sm"
                  variant="light"
                  className={viewMode === "list" ? 'btn-view-mode-list' : ''}
                  onClick={() => setViewMode("list")}
                >
                  List
                </Button>
                <Button
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  style={viewMode === "grid" ? { backgroundColor: '#003380', borderColor: '#003380', color: '#fff' } : {}}
                >
                  Grid
                </Button>
              </ButtonGroup>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && <ServiceOrderCardShimmer />}

          {!fetching && serviceOrders.length === 0 && (
            <EmptyState title="Service Orders" message="No service orders found" />
          )}

          {!fetching && serviceOrders.length > 0 && (
            <>
              {viewMode === "grid" ? (
                <div className="row g-2">
                  {serviceOrders.map((order) => {
                    const showProgressAndDelivery = ["IN_PROGRESS", "ACCEPTED"].includes(order.status) || (order as any).items?.some((item: any) => ["IN_PROGRESS", "ACCEPTED"].includes(item.status));
                    return (
                    <div key={order.id} className="col-md-6 col-xl-4 d-flex">
                      <ServiceOrderCard
                        order={order}
                        onView={(id) => router.push(`/service-orders/${id}`)}
                        onSubmitRequirements={
                          mode === "buyer" || mode === "admin"
                            ? (id) => {
                              setSelectedOrderId(id);
                              setShowRequirementsModal(true);
                            }
                            : undefined
                        }
                        onSubmitDelivery={
                          mode === "creator" || mode === "admin"
                            ? (id) => {
                              setSelectedOrderId(id);
                              setShowDeliveryModal(true);
                            }
                            : undefined
                        }
                        onComplete={
                          mode === "buyer" || mode === "admin"
                            ? (id) => {
                              setSelectedOrderId(id);
                              setShowCompleteModal(true);
                            }
                            : undefined
                        }
                        onAccept={
                          mode === "creator" || mode === "admin"
                            ? (id) => {
                              setSelectedOrderId(id);
                              setShowDecisionModal(true);
                            }
                            : undefined
                        }

                        onUpdateProgress={
                          mode === "creator" || mode === "admin"
                            ? (id) => {
                              setSelectedOrderId(id);
                              setShowProgressModal(true);
                            }
                            : undefined
                        }
                      />
                    </div>
                  );
                  })}
                </div>
              ) : (
                <Card className="shadow-sm">
                  <div className="table-responsive">
                    <Table className="align-middle mb-0 table-hover table-centered">
                      <thead className="bg-light-subtle">
                        <tr>
                          <th>ID</th>
                          <th>Buyer</th>
                          <th>Creator</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Created At</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {serviceOrders.map((order) => {
                          const buyer = (order as any).user || order.buyer;
                          return (
                            <tr key={order.id}>
                              <td>#{order.id}</td>
                              <td>{buyer?.name || "N/A"}</td>
                              <td>
                                {order.creator ? (
                                  <div className="d-flex align-items-center gap-2">
                                    {order.creator.avatarUrl ? (
                                      <Image
                                        src={formatUrl(order.creator.avatarUrl)}
                                        alt={order.creator.name || "Creator"}
                                        width={32}
                                        height={32}
                                        className="rounded-circle"
                                        style={{ objectFit: 'cover' }}
                                      />
                                    ) : (
                                      <div className="rounded-circle bg-light-subtle d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                                        <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-14" />
                                      </div>
                                    )}
                                    <div>
                                      <Link
                                        href={`/user/details?id=${order.creator.id}`}
                                        className="text-dark fw-medium text-decoration-none d-inline-flex align-items-center gap-1"
                                      >
                                        {order.creator.name}
                                        <IconifyIcon icon="bx:show" className="fs-12" style={{ color: '#003380' }} />
                                      </Link>
                                      <div className="d-flex align-items-center gap-2 mt-1">
                                        <div className="d-flex align-items-center gap-1">
                                          <div className="d-flex align-items-center" style={{ gap: '1px' }}>
                                            {Array.from({ length: 5 }).map((_, i) => {
                                              const rating = Number((order.creator as any)?.averageRating ?? 0);
                                              const filled = i < Math.round(rating);
                                              return (
                                                <IconifyIcon
                                                  key={i}
                                                  icon={filled ? "solar:star-bold" : "solar:star-linear"}
                                                  className={filled ? "text-warning" : "text-muted"}
                                                  style={{ fontSize: '10px' }}
                                                />
                                              );
                                            })}
                                          </div>
                                          <span className="text-muted" style={{ fontSize: '10px' }}>
                                            {Number((order.creator as any)?.averageRating ?? 0).toFixed(1)}
                                          </span>
                                        </div>
                                        <div className="d-flex align-items-center gap-1">
                                          <IconifyIcon
                                            icon="solar:heart-bold"
                                            className="text-danger"
                                            style={{ fontSize: '10px' }}
                                          />
                                          <span className="text-muted" style={{ fontSize: '10px' }}>
                                            {(order.creator as any)?.totalLikes ?? 0}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  "N/A"
                                )}
                              </td>
                              <td className="fw-semibold text-dark">{formatCurrency(order.amount)}</td>
                              <td>{getStatusBadge(order.status)}</td>
                              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                              <td>
                                <div className="d-flex gap-2 align-items-center">
                                  {/* Submit Requirements - Buyer action */}
                                  {["PENDING", "PAID"].includes(order.status) && !order.requirements && (mode === "buyer" || mode === "admin") && (
                                    <button
                                      onClick={() => {
                                        setSelectedOrderId(order.id);
                                        setShowRequirementsModal(true);
                                      }}
                                      className="btn btn-sm d-flex align-items-center justify-content-center gap-1"
                                      style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                                      title="Submit Requirements"
                                    >
                                      <IconifyIcon icon="bx:file" /> Submit Req.
                                    </button>
                                  )}
                                  {/* Accept/Decline Order - Creator action */}
                                  {["PENDING", "PAID", "REQUIREMENTS_SUBMITTED"].includes(order.status) && (mode === "creator" || mode === "admin") && (
                                    <>
                                      <button
                                        onClick={() => {
                                          setSelectedOrderId(order.id);
                                          setShowDecisionModal(true);
                                        }}
                                        className="btn btn-sm btn-primary d-flex align-items-center justify-content-center gap-1"
                                        title="Accept Order"
                                      >
                                        <IconifyIcon icon="bx:check" /> Accept
                                      </button>
                                      <button
                                        onClick={() => handleRejectOrder(order.id)}
                                        className="btn btn-sm btn-outline-danger d-flex align-items-center justify-content-center gap-1"
                                        title="Decline Order"
                                      >
                                        <IconifyIcon icon="bx:x" /> Decline
                                      </button>
                                    </>
                                  )}
                                  {/* Update Progress - Creator action */}
                                  {(["IN_PROGRESS", "ACCEPTED"].includes(order.status) || (order as any).items?.some((item: any) => ["IN_PROGRESS", "ACCEPTED"].includes(item.status))) && (mode === "creator" || mode === "admin") && (
                                    <button
                                      onClick={() => {
                                        setSelectedOrderId(order.id);
                                        setShowProgressModal(true);
                                      }}
                                      className="btn btn-sm btn-info text-white d-flex align-items-center justify-content-center gap-1"
                                      title="Update Progress"
                                    >
                                      <IconifyIcon icon="bx:line-chart" /> Progress
                                    </button>
                                  )}
                                  {/* Submit Delivery - Creator action */}
                                  {(["IN_PROGRESS", "ACCEPTED"].includes(order.status) || (order as any).items?.some((item: any) => ["IN_PROGRESS", "ACCEPTED"].includes(item.status))) && (mode === "creator" || mode === "admin") && (
                                    <button
                                      onClick={() => {
                                        setSelectedOrderId(order.id);
                                        setShowDeliveryModal(true);
                                      }}
                                      className="btn btn-sm btn-info text-white d-flex align-items-center justify-content-center gap-1"
                                      title="Submit Delivery"
                                    >
                                      <IconifyIcon icon="bx:upload" /> Delivery
                                    </button>
                                  )}
                                  {/* Complete Order - Buyer action */}
                                  {order.status === "SUBMITTED" && (mode === "buyer" || mode === "admin") && (
                                    <button
                                      onClick={() => {
                                        setSelectedOrderId(order.id);
                                        setShowCompleteModal(true);
                                      }}
                                      className="btn btn-sm btn-success d-flex align-items-center justify-content-center gap-1"
                                      title="Complete Order"
                                    >
                                      <IconifyIcon icon="bx:check-circle" /> Complete
                                    </button>
                                  )}

                                  <Dropdown className="ms-auto" align="end">
                                    <Dropdown.Toggle variant="light" size="sm" className="btn-icon" bsPrefix="p-0 border-0 bg-transparent text-muted">
                                      <IconifyIcon icon="bx:dots-vertical-rounded" className="fs-24" />
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                      <Dropdown.Item onClick={() => router.push(`/service-orders/${order.id}`)} className="d-flex align-items-center">
                                        <IconifyIcon icon="bx:show" className="me-2 text-muted fs-18" /> View Details
                                      </Dropdown.Item>
                                    </Dropdown.Menu>
                                  </Dropdown>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </Table>
                  </div>
                </Card>
              )}
            </>
          )}

          {serviceOrders.length > 0 && totalPages > 1 && (
            <div className="mt-3">
              <Pagination
                currentPage={currentPage + 1}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      </Col>
    </Row>
  );
};

export default ServiceOrderList;

