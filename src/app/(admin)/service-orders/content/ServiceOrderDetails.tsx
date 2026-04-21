"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge } from "react-bootstrap";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useServiceOrders from "@/hooks/useServiceOrders";
import type { ServiceOrderModel } from "@/types/service-order.model";
import { Service } from "@/types/service.model";
import ServiceOrderDetailsShimmer from "./components/ServiceOrderDetailsShimmer";
import SubmitRequirementsModal from "./components/SubmitRequirementsModal";
import SubmitDeliveryModal from "./components/SubmitDeliveryModal";
import CompleteOrderModal from "./components/CompleteOrderModal";
import { formatCurrency, formatUrl, isImageUrl } from "@/types/utils";
import Image from "next/image";
import EmptyState from "@/components/EmptyState";

const ServiceOrderDetails = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    getOrderById,
    serviceOrder,
    loading,
    fetching,
    requirementsForm,
    deliveryForm,
    completeForm,
    submitRequirements,
    submitDelivery,
    completeOrder,
  } = useServiceOrders();

  const [order, setOrder] = useState<ServiceOrderModel | null>(null);
  const [showRequirementsModal, setShowRequirementsModal] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);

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

  const handleSubmitRequirements = async (values: any) => {
    if (!order) return;
    await submitRequirements(order.id, values);
    await getOrderById(order.id);
  };

  const handleSubmitDelivery = async (values: any) => {
    if (!order) return;
    await submitDelivery(order.id, values);
    await getOrderById(order.id);
  };

  const handleCompleteOrder = async (values: any) => {
    if (!order) return;
    await completeOrder(order.id, values);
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

  const services: Service[] = (order.services && order.services.length > 0)
    ? order.services
    : ((order as any).items ? (order as any).items.map((it: any) => it.service).filter(Boolean) : []);

  return (
    <>
      <SubmitRequirementsModal
        show={showRequirementsModal}
        onHide={() => {
          setShowRequirementsModal(false);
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
          completeForm.reset();
        }}
        onSubmit={handleCompleteOrder}
        loading={loading}
        control={completeForm.control}
        handleSubmit={completeForm.handleSubmit}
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
              <Row className="g-2">
                <Col md={6}>
                  <div className="text-muted small">Order ID</div>
                  <div className="fw-semibold text-dark">#{order.id}</div>
                </Col>
                <Col md={6}>
                  <div className="text-muted small">Status</div>
                  <div>{getStatusBadge(order.status)}</div>
                </Col>
                <Col md={6}>
                  <div className="text-muted small">Amount</div>
                  <div className="fw-semibold text-dark fs-5">{formatCurrency(order.amount)}</div>
                </Col>
                <Col md={6}>
                  <div className="text-muted small">Payment Method</div>
                  <div className="fw-medium">{order.method}</div>
                </Col>
                <Col md={6}>
                  <div className="text-muted small">Currency</div>
                  <div className="fw-medium">{order.currency}</div>
                </Col>
                <Col md={6}>
                  <div className="text-muted small">Payment Reference</div>
                  <div className="fw-medium">{order.paymentRef}</div>
                </Col>
                {order.remark && (
                  <Col xs={12}>
                    <div className="text-muted small">Remark</div>
                    <div>{order.remark}</div>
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
              <Row className="g-2">
                {order.buyer && (
                  <Col md={6}>
                    <div className="text-muted small">Buyer</div>
                    <div className="fw-medium">{order.buyer.name}</div>
                    <div className="text-muted small">{order.buyer.emailAddress}</div>
                  </Col>
                )}
                {order.creator && (
                  <Col md={6}>
                    <div className="text-muted small">Creator</div>
                    <div className="fw-medium">{order.creator.name}</div>
                    <div className="text-muted small">{order.creator.emailAddress}</div>
                  </Col>
                )}
              </Row>
            </CardBody>
          </Card>

          {/* Services */}
          {services.length > 0 && (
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
                              <div className="bg-light rounded overflow-hidden" style={{ height: 100, position: 'relative' }}>
                                {service.thumbnail ? (
                                  <Image
                                    src={formatUrl(service.thumbnail)}
                                    alt={service.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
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
                                  <Badge bg="light" text="dark" className="small">{service.type?.replace(/_/g, ' ')}</Badge>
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
          )}

          {/* Requirements */}
          {order.requirements && order.requirements.length > 0 && (
            <Card className="border-0 shadow-sm mb-3">
              <CardHeader className="bg-light-subtle">
                <CardTitle as="h4" className="mb-0">Requirements</CardTitle>
              </CardHeader>
              <CardBody>
                {order.requirements.map((req, idx) => (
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
                ))}
                {order.requirementsNote && (
                  <div className="mt-3 p-3 bg-light rounded">
                    <div className="text-muted small">Note</div>
                    <div>{order.requirementsNote}</div>
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* Delivery */}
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

          {/* Feedback */}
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
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="bg-light-subtle">
              <CardTitle as="h5" className="mb-0">Actions</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="d-grid gap-2">
                {order.status === "PENDING" && !order.requirements && (
                  <Button
                    variant="primary"
                    onClick={() => setShowRequirementsModal(true)}
                    disabled={loading}
                  >
                    <IconifyIcon icon="bx:file" className="me-1" />
                    Submit Requirements
                  </Button>
                )}
                {order.status === "PENDING" && order.requirements && (
                  <Button
                    variant="info"
                    onClick={() => setShowDeliveryModal(true)}
                    disabled={loading}
                  >
                    <IconifyIcon icon="bx:upload" className="me-1" />
                    Submit Delivery
                  </Button>
                )}
                {order.status === "SUBMITTED" && (
                  <Button
                    variant="success"
                    onClick={() => setShowCompleteModal(true)}
                    disabled={loading}
                  >
                    <IconifyIcon icon="bx:check-circle" className="me-1" />
                    Complete Order
                  </Button>
                )}
                <Button variant="outline-secondary" onClick={() => router.back()}>
                  <IconifyIcon icon="bx:arrow-back" className="me-1" />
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

