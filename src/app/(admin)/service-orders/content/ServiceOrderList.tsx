"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table, Badge } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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

interface ServiceOrderListProps {
  mode?: "admin" | "buyer" | "creator";
}

const ServiceOrderList = ({ mode = "admin" }: ServiceOrderListProps) => {
  const searchParams = useSearchParams();
  const serviceId = searchParams.get("serviceId");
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
    requirementsForm,
    deliveryForm,
    completeForm,
    submitRequirements,
    submitDelivery,
    completeOrder,
  } = useServiceOrders();

  const router = useRouter();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showRequirementsModal, setShowRequirementsModal] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  useEffect(() => {
    // Set serviceId filter if provided in query params
    if (serviceId) {
      const serviceIdNum = Number(serviceId);
      if (!isNaN(serviceIdNum)) {
        setFilter((prev) => ({ ...prev, serviceId: serviceIdNum }));
      }
    }
  }, [serviceId]);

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
          requirementsForm.reset();
        }}
        onSubmit={handleSubmitRequirements}
        loading={loading}
        control={requirementsForm.control}
        handleSubmit={requirementsForm.handleSubmit}
        getValues={requirementsForm.getValues}
        setValue={requirementsForm.setValue}
      />

      <SubmitDeliveryModal
        show={showDeliveryModal}
        onHide={() => {
          setShowDeliveryModal(false);
          setSelectedOrderId(null);
          deliveryForm.reset();
        }}
        onSubmit={handleSubmitDelivery}
        loading={loading}
        control={deliveryForm.control}
        handleSubmit={deliveryForm.handleSubmit}
        setValue={deliveryForm.setValue}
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

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              {serviceId ? `Service Orders (Service #${serviceId})` : getTitle()}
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
                  setFilter({ status: v.toString() });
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
                <div className="row g-3">
                  {serviceOrders.map((order) => (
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
                                        href={`/users/${order.creator.id}`}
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
                                <div className="d-flex gap-2">
                                  <button
                                    onClick={() => router.push(`/service-orders/${order.id}`)}
                                    className="btn btn-sm btn-outline-dark"
                                    title="View Details"
                                  >
                                    <IconifyIcon icon="bx:show" />
                                  </button>
                                  {/* Submit Requirements - Buyer action */}
                                  {order.status === "PENDING" && !order.requirements && (mode === "buyer" || mode === "admin") && (
                                    <button
                                      onClick={() => {
                                        setSelectedOrderId(order.id);
                                        setShowRequirementsModal(true);
                                      }}
                                      className="btn btn-sm"
                                      style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                                      title="Submit Requirements"
                                    >
                                      <IconifyIcon icon="bx:file" />
                                    </button>
                                  )}
                                  {/* Submit Delivery - Creator action */}
                                  {order.status === "PENDING" && order.requirements && (mode === "creator" || mode === "admin") && (
                                    <button
                                      onClick={() => {
                                        setSelectedOrderId(order.id);
                                        setShowDeliveryModal(true);
                                      }}
                                      className="btn btn-sm btn-info"
                                      title="Submit Delivery"
                                    >
                                      <IconifyIcon icon="bx:upload" />
                                    </button>
                                  )}
                                  {/* Complete Order - Buyer action */}
                                  {order.status === "SUBMITTED" && (mode === "buyer" || mode === "admin") && (
                                    <button
                                      onClick={() => {
                                        setSelectedOrderId(order.id);
                                        setShowCompleteModal(true);
                                      }}
                                      className="btn btn-sm btn-success"
                                      title="Complete Order"
                                    >
                                      <IconifyIcon icon="bx:check-circle" />
                                    </button>
                                  )}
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

