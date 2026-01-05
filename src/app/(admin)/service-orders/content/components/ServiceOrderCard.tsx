"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency } from "@/types/utils";
import { Card, CardBody, Badge } from "react-bootstrap";
import { ServiceOrderModel } from "@/types/service-order.model";
import { useRouter } from "next/navigation";

interface ServiceOrderCardProps {
  order: ServiceOrderModel;
  onView?: (id: number) => void;
  onSubmitRequirements?: (id: number) => void;
  onSubmitDelivery?: (id: number) => void;
  onComplete?: (id: number) => void;
}

const ServiceOrderCard = ({
  order,
  onView,
  onSubmitRequirements,
  onSubmitDelivery,
  onComplete,
}: ServiceOrderCardProps) => {
  const router = useRouter();
  const { id, amount, status, buyer, creator, services, createdAt, paymentRef } = order;

  const getStatusBadge = () => {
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

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking on buttons
    if ((e.target as HTMLElement).closest("button")) return;
    if (onView) onView(id);
    else router.push(`/service-orders/${id}`);
  };

  return (
    <Card
      className="position-relative h-100 w-100 d-flex flex-column cursor-pointer"
      onClick={handleCardClick}
      style={{ cursor: "pointer" }}
    >
      <div className="bg-light rounded-top overflow-hidden" style={{ height: 140 }}>
        <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
          <IconifyIcon icon="solar:case-round-bold-duotone" className="fs-1" />
        </div>
      </div>

      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1" style={{ minHeight: 200 }}>
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div className="text-dark fw-medium fs-16">Order #{id}</div>
        </div>

        {/* Buyer/Creator Info */}
        {buyer && (
          <div className="mt-2">
            <small className="text-muted d-block">
              Buyer: <span className="text-dark fw-medium">{buyer.name}</span>
            </small>
          </div>
        )}
        {creator && (
          <div className="mt-1">
            <small className="text-muted d-block">
              Creator: <span className="text-dark fw-medium">{creator.name}</span>
            </small>
          </div>
        )}

        {/* Services */}
        {services && services.length > 0 && (
          <div className="mt-2">
            <small className="text-muted d-block">
              Services: <span className="text-dark">{services.length} item(s)</span>
            </small>
          </div>
        )}

        <div className="d-flex align-items-center justify-content-between mt-2 flex-wrap gap-2">
          <div className="d-flex align-items-center gap-2">
            <h4 className="mb-0 fw-semibold text-dark">{formatCurrency(amount)}</h4>
          </div>
          <div className="text-muted small">
            {new Date(createdAt).toLocaleDateString()}
          </div>
        </div>

        {/* Payment Ref */}
        {paymentRef && (
          <div className="mt-2">
            <small className="text-muted">Ref: {paymentRef}</small>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-3 d-flex gap-2 mt-auto">
          {status === "PENDING" && !order.requirements && onSubmitRequirements && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSubmitRequirements(id);
              }}
              className="btn btn-primary d-flex align-items-center justify-content-center gap-1 flex-grow-1"
            >
              <IconifyIcon icon="bx:file" className="align-middle" /> Submit Requirements
            </button>
          )}
          {status === "PENDING" && order.requirements && onSubmitDelivery && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSubmitDelivery(id);
              }}
              className="btn btn-info d-flex align-items-center justify-content-center gap-1 flex-grow-1"
            >
              <IconifyIcon icon="bx:upload" className="align-middle" /> Submit Delivery
            </button>
          )}
          {status === "SUBMITTED" && onComplete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onComplete(id);
              }}
              className="btn btn-success d-flex align-items-center justify-content-center gap-1 flex-grow-1"
            >
              <IconifyIcon icon="bx:check-circle" className="align-middle" /> Complete
            </button>
          )}
          {onView && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onView(id);
              }}
              className="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 flex-grow-1"
            >
              <IconifyIcon icon="bx:show" className="align-middle" /> View
            </button>
          )}
        </div>

        <span className="position-absolute top-0 end-0 p-3">{getStatusBadge()}</span>
      </CardBody>
    </Card>
  );
};

export default ServiceOrderCard;




