"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge, ProgressBar } from "react-bootstrap";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useServiceOrders from "@/hooks/useServiceOrders";
import type { ServiceOrderModel, ServiceOrderItemModel } from "@/types/service-order.model";
import { Service } from "@/types/service.model";
import ServiceOrderDetailsShimmer from "./components/ServiceOrderDetailsShimmer";
import SubmitRequirementsModal from "./components/SubmitRequirementsModal";
import SubmitDeliveryModal from "./components/SubmitDeliveryModal";
import CompleteOrderModal from "./components/CompleteOrderModal";
import DecisionModal from "./components/DecisionModal";
import ProgressModal from "./components/ProgressModal";
import { formatCurrency, formatUrl, isImageUrl } from "@/types/utils";
import Image from "next/image";
import EmptyState from "@/components/EmptyState";
import { useAuthStore } from "@/store/auth.store";

const ServiceOrderDetails = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    getOrderById,
    serviceOrder,
    loading,
    fetching,
    itemRequirementsForm,
    itemDeliveryForm,
    completeForm,
    decisionForm,
    progressForm,
    submitRequirements,
    submitDelivery,
    completeOrder,
    confirmPayment,
    submitDecision,
    updateProgress,
    approveItem,
    rejectItem,
    cancelItem,
  } = useServiceOrders();

  const { user } = useAuthStore();

  const [order, setOrder] = useState<ServiceOrderModel | null>(null);
  const [showRequirementsModal, setShowRequirementsModal] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [activeItemId, setActiveItemId] = useState<number | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!params?.id) return;
      const idNum = Number(params.id);
      await getOrderById(idNum);
    };
    run();
  }, [params?.id, getOrderById]);

  useEffect(() => {
    if (serviceOrder) {
      setOrder(serviceOrder);
    }
  }, [serviceOrder]);

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "PENDING":
        return <Badge style={{ backgroundColor: "#003380", color: "#fff" }}>Pending</Badge>;
      case "IN_PROGRESS":
        return <Badge bg="primary">In Progress</Badge>;
      case "SUBMITTED":
        return <Badge bg="info">Submitted</Badge>;
      case "COMPLETED":
        return <Badge bg="success">Completed</Badge>;
      case "CANCELLED":
        return <Badge bg="danger">Cancelled</Badge>;
      case "REJECTED":
        return <Badge bg="warning">Rejected</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const handleConfirmPayment = async () => {
    if (!order) return;
    await confirmPayment(order.id);
    await getOrderById(order.id);
  };

  const handleSubmitRequirements = async (values: any) => {
    if (!order) return;
    const targetId = activeItemId || order.id;
    await submitRequirements(targetId, values);
    setShowRequirementsModal(false);
    setActiveItemId(null);
    await getOrderById(order.id);
  };

  const handleSubmitDelivery = async (values: any) => {
    if (!order) return;
    const targetId = activeItemId || order.id;
    await submitDelivery(targetId, values);
    setShowDeliveryModal(false);
    setActiveItemId(null);
    await getOrderById(order.id);
  };

  const handleCompleteOrder = async (values: any) => {
    if (!order) return;
    const targetId = activeItemId || order.id;
    await completeOrder(targetId, values);
    setShowCompleteModal(false);
    setActiveItemId(null);
    await getOrderById(order.id);
  };

  const handleSubmitDecision = async (values: any) => {
    if (!order) return;
    const targetId = activeItemId || order.id;
    await submitDecision(targetId, { ...values, status: "ACCEPTED" });
    setShowDecisionModal(false);
    setActiveItemId(null);
    await getOrderById(order.id);
  };

  const handleUpdateProgress = async (values: any) => {
    if (!order) return;
    const targetId = activeItemId || order.id;
    await updateProgress(targetId, values);
    setShowProgressModal(false);
    setActiveItemId(null);
    await getOrderById(order.id);
  };

  const handleApproveDelivery = async (itemId?: number) => {
    if (!order) return;
    const targetId = typeof itemId === "number" ? itemId : activeItemId || order.id;
    await approveItem(targetId);
    await getOrderById(order.id);
  };

  const handleRejectDelivery = async (itemId?: number) => {
    if (!order) return;
    const targetId = typeof itemId === "number" ? itemId : activeItemId || order.id;
    if (!window.confirm("Are you sure you want to reject this item delivery?")) return;
    await rejectItem(targetId);
    await getOrderById(order.id);
  };

  const handleRejectOrder = async (itemId?: number) => {
    if (!order) return;
    const targetId = typeof itemId === "number" ? itemId : activeItemId || order.id;
    if (!window.confirm("Are you sure you want to reject this service order?")) return;
    await submitDecision(targetId, { status: "REJECTED" });
    await getOrderById(order.id);
  };

  const handleCancelItem = async (itemId?: number) => {
    if (!order) return;
    if (!window.confirm("Are you sure you want to cancel this order/item?")) return;
    const targetId = typeof itemId === "number" ? itemId : activeItemId || order.id;
    await cancelItem(targetId);
    await getOrderById(order.id);
  };

  if (fetching && !order) {
    return <ServiceOrderDetailsShimmer />;
  }

  if (!order) {
    return (
      <Card>
        <CardBody className="text-center py-5">
          <p className="mb-0">Service Order not found</p>
        </CardBody>
      </Card>
    );
  }

  const services: Service[] =
    order.services && order.services.length > 0
      ? order.services
      : (order as any).items
        ? (order as any).items.map((it: any) => it.service).filter(Boolean)
        : [];

  const items: ServiceOrderItemModel[] = order.items || [];
  
  const isProvider = Number(user?.id) === Number(order.creatorId);
  const isBuyer = Number(user?.id) === Number(order.buyerId) || Number(user?.id) === Number((order as any).userId);
  const isAdmin = user?.role?.toUpperCase() === "SUPER_ADMIN" || user?.role?.toUpperCase() === "ADMIN";

  return (
    <>
      <SubmitRequirementsModal
        show={showRequirementsModal}
        onHide={() => {
          setShowRequirementsModal(false);
          setActiveItemId(null);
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
          setActiveItemId(null);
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
          setActiveItemId(null);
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
          setActiveItemId(null);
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
          setActiveItemId(null);
          progressForm.reset();
        }}
        onSubmit={handleUpdateProgress}
        loading={loading}
        control={progressForm.control}
        handleSubmit={progressForm.handleSubmit}
      />

      <Row>
        <Col xl={9} lg={8}>
          {/* Order Info Card */}
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="bg-light-subtle">
              <CardTitle as="h4" className="mb-0 d-flex align-items-center gap-2">
                <IconifyIcon icon="solar:document-text-bold-duotone" className="text-primary fs-20" />
                Order Information
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-3">
                <Col md={4}>
                  <div className="text-muted small">Order ID</div>
                  <div className="fw-semibold text-dark">#{order.id}</div>
                </Col>
                <Col md={4}>
                  <div className="text-muted small">Status</div>
                  <div>{getStatusBadge(order.status)}</div>
                </Col>
                <Col md={4}>
                  <div className="text-muted small">Amount</div>
                  <div className="fw-semibold text-dark fs-5">{formatCurrency(order.amount)}</div>
                </Col>
                <Col md={4}>
                  <div className="text-muted small">Payment Method</div>
                  <div className="fw-medium">{order.method}</div>
                </Col>
                <Col md={4}>
                  <div className="text-muted small">Currency</div>
                  <div className="fw-medium">{order.currency}</div>
                </Col>
                <Col md={4}>
                  <div className="text-muted small">Payment Reference</div>
                  <div className="fw-medium">{order.paymentRef}</div>
                </Col>
                {order.remark && (
                  <Col xs={12}>
                    <div className="text-muted small">Remark</div>
                    <div className="p-2 bg-light rounded">{order.remark}</div>
                  </Col>
                )}
                <Col md={6}>
                  <div className="text-muted small">Created At</div>
                  <div>{new Date(order.createdAt).toLocaleString()}</div>
                </Col>
                <Col md={6}>
                  <div className="text-muted small">Updated At</div>
                  <div>{new Date(order.updatedAt).toLocaleString()}</div>
                </Col>
              </Row>
            </CardBody>
          </Card>

          {/* Buyer & Creator Info */}
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="bg-light-subtle">
              <CardTitle as="h4" className="mb-0">Parties</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-3">
                {order.buyer && (
                  <Col md={6}>
                    <div className="text-muted small mb-1">Buyer</div>
                    <div className="fw-medium text-dark">{order.buyer.name}</div>
                    <div className="text-muted small">{order.buyer.emailAddress}</div>
                  </Col>
                )}
                {order.creator && (
                  <Col md={6}>
                    <div className="text-muted small mb-1">Creator</div>
                    <div className="fw-medium text-dark">{order.creator.name}</div>
                    <div className="text-muted small">{order.creator.emailAddress}</div>
                  </Col>
                )}
              </Row>
            </CardBody>
          </Card>

          {/* Items / Services Breakdown */}
          {items.length > 0 ? (
            <Card className="border-0 shadow-sm mb-3">
              <CardHeader className="bg-light-subtle d-flex justify-content-between align-items-center">
                <CardTitle as="h4" className="mb-0">Order Items ({items.length})</CardTitle>
              </CardHeader>
              <CardBody>
                <Row className="g-3">
                  {items.map((item, idx) => {
                  const service = item.service || services.find((s) => s.id === item.serviceId);
                  const itemStatus = item.status || order.status;
                  let progressPercent = item.progress?.percent ?? item.percent;
                  if (typeof progressPercent !== 'number') {
                    if (itemStatus === "COMPLETED") progressPercent = 100;
                    else if (itemStatus === "SUBMITTED") progressPercent = 90;
                    else progressPercent = 0;
                  }
                  return (
                    <Col lg={4} md={6} key={item.id || idx} className="d-flex">
                      <Card className="border shadow-none w-100 d-flex flex-column">
                        <CardBody className="d-flex flex-column p-3">
                          <div className="bg-light rounded overflow-hidden mb-3" style={{ height: 140, position: "relative" }}>
                            {service?.thumbnail ? (
                              <Image
                                src={formatUrl(service.thumbnail)}
                                alt={service.title || `Item #${item.id}`}
                                fill
                                style={{ objectFit: "cover" }}
                              />
                            ) : (
                              <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
                                <IconifyIcon icon="solar:case-round-bold-duotone" className="fs-1" />
                              </div>
                            )}
                          </div>
                          
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h5 className="fw-bold text-dark mb-1 text-truncate" style={{ maxWidth: '180px' }}>{service?.title || `Item #${item.id}`}</h5>
                              {service?.type && (
                                <Badge bg="light" text="dark" className="small">
                                  {service.type.replace(/_/g, " ")}
                                </Badge>
                              )}
                            </div>
                            <div className="text-end">
                              {getStatusBadge(item.status || order.status)}
                              <div className="fw-bold text-primary mt-1 fs-5">
                                {formatCurrency(item.amount || service?.price || 0)}
                              </div>
                            </div>
                          </div>

                          {item.decision && (item.decision.startDate || item.decision.endDate) && (
                            <div className="mb-2 p-2 bg-light rounded small d-flex flex-wrap gap-2">
                              <div><strong>Start:</strong> {item.decision.startDate}</div>
                              <div><strong>End:</strong> {item.decision.endDate}</div>
                              {item.decision.remark && <div><strong>Remark:</strong> {item.decision.remark}</div>}
                            </div>
                          )}

                          <div className="mb-2">
                            <div className="d-flex justify-content-between small mb-1">
                              <span className="text-muted">Progress</span>
                              <span className="fw-semibold">{progressPercent}%</span>
                            </div>
                            <ProgressBar now={progressPercent} variant="info" style={{ height: "6px" }} />
                            {item.progress?.remark && (
                              <div className="small text-muted mt-1 text-truncate">Update: {item.progress.remark}</div>
                            )}
                          </div>

                          <div className="d-flex flex-wrap gap-2 mt-auto pt-3 border-top">
                            {["PENDING", "PAID"].includes(item.status || order.status) && (isBuyer || isAdmin) && (
                              <Button
                                size="sm"
                                variant="outline-primary"
                                onClick={() => {
                                  setActiveItemId(item.id);
                                  setShowRequirementsModal(true);
                                }}
                              >
                                <IconifyIcon icon="bx:file" className="me-1" /> Requirements
                              </Button>
                            )}
                            {["PENDING", "PAID", "REQUIREMENTS_SUBMITTED"].includes(item.status || order.status) && (isProvider || isAdmin) && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline-primary"
                                  onClick={() => {
                                    setActiveItemId(item.id);
                                    setShowDecisionModal(true);
                                  }}
                                >
                                  <IconifyIcon icon="bx:check" className="me-1" /> Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() => handleRejectOrder(item.id)}
                                >
                                  <IconifyIcon icon="bx:x" className="me-1" /> Decline
                                </Button>
                              </>
                            )}
                            {["IN_PROGRESS", "ACCEPTED"].includes(item.status || order.status) && (isProvider || isAdmin) && (
                              <Button
                                size="sm"
                                variant="outline-info"
                                onClick={() => {
                                  setActiveItemId(item.id);
                                  setShowProgressModal(true);
                                }}
                              >
                                <IconifyIcon icon="bx:line-chart" className="me-1" /> Update Progress
                              </Button>
                            )}
                            {["IN_PROGRESS", "ACCEPTED"].includes(item.status || order.status) && (isProvider || isAdmin) && (
                              <Button
                                size="sm"
                                variant="outline-dark"
                                onClick={() => {
                                  setActiveItemId(item.id);
                                  setShowDeliveryModal(true);
                                }}
                              >
                                <IconifyIcon icon="bx:upload" className="me-1" /> Deliver Work
                              </Button>
                            )}
                            {["SUBMITTED", "DELIVERED"].includes(item.status || order.status) && (isBuyer || isAdmin) && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline-success"
                                  onClick={() => handleApproveDelivery(item.id)}
                                >
                                  <IconifyIcon icon="bx:check" className="me-1" /> Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-warning"
                                  onClick={() => handleRejectDelivery(item.id)}
                                >
                                  <IconifyIcon icon="bx:x" className="me-1" /> Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </CardBody>
                      </Card>
                    </Col>
                  );
                })}
                </Row>
              </CardBody>
            </Card>
          ) : services.length > 0 ? (
            <Card className="border-0 shadow-sm mb-3">
              <CardHeader className="bg-light-subtle">
                <CardTitle as="h4" className="mb-0">Services</CardTitle>
              </CardHeader>
              <CardBody>
                <Row className="g-2">
                  {services.map((service) => (
                    <Col key={service.id} md={12}>
                      <Card className="border shadow-none mb-2">
                        <CardBody>
                          <Row className="align-items-center g-2">
                            <Col md={3}>
                              <div className="bg-light rounded overflow-hidden" style={{ height: 100, position: "relative" }}>
                                {service.thumbnail ? (
                                  <Image
                                    src={formatUrl(service.thumbnail)}
                                    alt={service.title}
                                    fill
                                    style={{ objectFit: "cover" }}
                                  />
                                ) : (
                                  <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
                                    <IconifyIcon icon="solar:case-round-bold-duotone" className="fs-1" />
                                  </div>
                                )}
                              </div>
                            </Col>
                            <Col md={9}>
                              <div className="d-flex justify-content-between align-items-start">
                                <div>
                                  <h5 className="fw-bold text-dark mb-1">{service.title}</h5>
                                  <Badge bg="light" text="dark" className="small">
                                    {service.type?.replace(/_/g, " ")}
                                  </Badge>
                                </div>
                                <div className="text-end">
                                  <div className="fw-bold text-primary fs-5">{formatCurrency(service.price)}</div>
                                </div>
                              </div>
                              {service.description && (
                                <div
                                  className="text-muted small mt-2"
                                  dangerouslySetInnerHTML={{ __html: service.description }}
                                />
                              )}
                            </Col>
                          </Row>
                        </CardBody>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </CardBody>
            </Card>
          ) : null}

          {/* Requirements Section */}
          {((Array.isArray(order.requirements) && order.requirements.length > 0) || (order.requirements && !Array.isArray(order.requirements) && ((order.requirements as any).description || (order.requirements as any).files?.length > 0))) && (
            <Card className="border-0 shadow-sm mb-3">
              <CardHeader className="bg-light-subtle">
                <CardTitle as="h4" className="mb-0">Requirements</CardTitle>
              </CardHeader>
              <CardBody>
                {Array.isArray(order.requirements) ? (
                  order.requirements.map((req, idx) => (
                    <div key={idx} className="mb-3 p-3 border rounded">
                      <div className="fw-medium">{req.title}</div>
                      {req.value && <div className="text-muted mt-1">{req.value}</div>}
                      {req.fileUrl && (
                        <div className="mt-2">
                          {isImageUrl(req.fileUrl) ? (
                            <Image
                              src={formatUrl(req.fileUrl)}
                              alt={req.title}
                              width={200}
                              height={150}
                              className="rounded border"
                              style={{ objectFit: "cover" }}
                            />
                          ) : (
                            <a href={formatUrl(req.fileUrl)} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary">
                              <IconifyIcon icon="bx:download" className="me-1" />
                              Download File
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="p-3 border rounded">
                    {(order.requirements as any).description && (
                      <div className="mb-3">
                        <div className="fw-semibold mb-1">Description</div>
                        <div className="text-muted">{(order.requirements as any).description}</div>
                      </div>
                    )}
                    {(order.requirements as any).files?.map((file: any, idx: number) => (
                      <div key={idx} className="mt-2">
                        {file.url && isImageUrl(file.url) ? (
                          <Image
                            src={formatUrl(file.url)}
                            alt={file.name?.[0] || `Requirement File #${idx + 1}`}
                            width={200}
                            height={150}
                            className="rounded border"
                            style={{ objectFit: "cover" }}
                          />
                        ) : file.url ? (
                          <a href={formatUrl(file.url)} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary">
                            <IconifyIcon icon="bx:download" className="me-1" />
                            Download {file.name?.[0] || `File #${idx + 1}`}
                          </a>
                        ) : null}
                      </div>
                    ))}
                  </div>
                )}
                {order.requirementsNote && (
                  <div className="mt-3 p-3 bg-light rounded">
                    <div className="text-muted small">Note</div>
                    <div>{order.requirementsNote}</div>
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* Delivery Section */}
          {order.submittedFileUrl && (
            <Card className="border-0 shadow-sm mb-3">
              <CardHeader className="bg-light-subtle">
                <CardTitle as="h4" className="mb-0">Delivery</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="mb-3">
                  {isImageUrl(order.submittedFileUrl) ? (
                    <Image
                      src={formatUrl(order.submittedFileUrl)}
                      alt="Delivery"
                      width={400}
                      height={300}
                      className="rounded border"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <a
                      href={formatUrl(order.submittedFileUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <IconifyIcon icon="bx:download" className="me-1" />
                      Download Delivery File
                    </a>
                  )}
                </div>
                {order.creatorFeedback && (
                  <div className="p-3 bg-light rounded">
                    <div className="text-muted small">Creator Feedback</div>
                    <div>{order.creatorFeedback}</div>
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* Feedback Section */}
          {order.advertiserFeedback && (
            <Card className="border-0 shadow-sm mb-3">
              <CardHeader className="bg-light-subtle">
                <CardTitle as="h4" className="mb-0">Buyer Feedback</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="p-3 bg-light rounded">{order.advertiserFeedback}</div>
              </CardBody>
            </Card>
          )}
        </Col>

        {/* Right Sidebar - Actions */}
        <Col xl={3} lg={4}>
          <Card className="border-0 shadow-sm mb-3 position-sticky" style={{ top: "20px" }}>
            <CardHeader className="bg-light-subtle">
              <CardTitle as="h5" className="mb-0">Actions & Management</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="d-grid gap-2">
                {/* BUYER ACTIONS */}
                {(isBuyer || isAdmin) && (
                  <>
                    {["PENDING", "PAID"].includes(order.status) && (
                      <Button
                        variant="outline-success"
                        onClick={handleConfirmPayment}
                        disabled={loading}
                        className="d-flex align-items-center justify-content-center gap-2"
                      >
                        <IconifyIcon icon="bx:dollar-circle" className="fs-18" />
                        Confirm Payment
                      </Button>
                    )}

                    {["PENDING", "PAID", "ACCEPTED"].includes(order.status) && (
                      <Button
                        variant="primary"
                        onClick={() => {
                          setActiveItemId(null);
                          setShowRequirementsModal(true);
                        }}
                        disabled={loading}
                        className="d-flex align-items-center justify-content-center gap-2"
                        style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                      >
                        <IconifyIcon icon="bx:file" className="fs-18" />
                        Submit Requirements
                      </Button>
                    )}

                    {["SUBMITTED", "DELIVERED"].includes(order.status) && (
                      <>
                        <Button
                          variant="success"
                          onClick={() => handleApproveDelivery()}
                          disabled={loading}
                          className="d-flex align-items-center justify-content-center gap-2"
                        >
                          <IconifyIcon icon="bx:check-circle" className="fs-18" />
                          Approve Delivery
                        </Button>
                        <Button
                          variant="warning"
                          onClick={() => handleRejectDelivery()}
                          disabled={loading}
                          className="d-flex align-items-center justify-content-center gap-2 text-dark"
                        >
                          <IconifyIcon icon="bx:x-circle" className="fs-18" />
                          Reject Delivery
                        </Button>
                      </>
                    )}
                  </>
                )}

                {/* PROVIDER ACTIONS */}
                {(isProvider || isAdmin) && (
                  <>
                    {["PENDING", "PAID", "REQUIREMENTS_SUBMITTED"].includes(order.status) && (
                      <>
                        <Button
                          variant="success"
                          onClick={() => {
                            setActiveItemId(null);
                            setShowDecisionModal(true);
                          }}
                          disabled={loading}
                          className="d-flex align-items-center justify-content-center gap-2"
                        >
                          <IconifyIcon icon="bx:check" className="fs-18" />
                          Accept Order
                        </Button>
                        <Button
                          variant="outline-danger"
                          onClick={() => handleRejectOrder()}
                          disabled={loading}
                          className="d-flex align-items-center justify-content-center gap-2"
                        >
                          <IconifyIcon icon="bx:x" className="fs-18" />
                          Decline Order
                        </Button>
                      </>
                    )}

                    {(["IN_PROGRESS", "ACCEPTED"].includes(order.status) || items.some(item => ["IN_PROGRESS", "ACCEPTED"].includes(item.status || ""))) && (
                      <>
                        <Button
                          variant="info"
                          onClick={() => {
                            setActiveItemId(null);
                            setShowProgressModal(true);
                          }}
                          disabled={loading}
                          className="d-flex align-items-center justify-content-center gap-2 text-white"
                        >
                          <IconifyIcon icon="bx:line-chart" className="fs-18" />
                          Update Progress
                        </Button>
                        <Button
                          variant="primary"
                          onClick={() => {
                            setActiveItemId(null);
                            setShowDeliveryModal(true);
                          }}
                          disabled={loading}
                          className="d-flex align-items-center justify-content-center gap-2"
                          style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                        >
                          <IconifyIcon icon="bx:upload" className="fs-18" />
                          Deliver Work
                        </Button>
                      </>
                    )}
                  </>
                )}

                <hr className="my-2" />

                <Button variant="outline-secondary" onClick={() => router.back()} className="d-flex align-items-center justify-content-center gap-2">
                  <IconifyIcon icon="bx:arrow-back" className="fs-18" />
                  Back
                </Button>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ServiceOrderDetails;
