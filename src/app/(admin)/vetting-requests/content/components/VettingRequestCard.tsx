"use client";

import { Card, CardBody, Button, Badge } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { VettingRequestModel } from "@/types/vetting-request.model";
import { formatCurrency, formatUrl } from "@/types/utils";
import Image from "next/image";

interface AdminAction {
  label: string;
  type: string;
}

interface VettingRequestCardProps {
  request: VettingRequestModel;
  onViewDocuments?: (request: VettingRequestModel) => void;
  onEdit?: (request: VettingRequestModel) => void;
  onUpdateStatus?: (request: VettingRequestModel) => void;
}

const statusVariants: Record<string, { bg: string; text: string }> = {
  PENDING_PAYMENT: { bg: "#ffc107", text: "#000" },
  PAID: { bg: "#0dcaf0", text: "#000" },
  SUBMITTED: { bg: "#3b80ff", text: "#fff" },
  IN_REVIEW: { bg: "#0dcaf0", text: "#000" },
  APPROVED: { bg: "#198754", text: "#fff" },
  REJECTED: { bg: "#dc3545", text: "#fff" },
  REQUIRES_UPDATE: { bg: "#fd7e14", text: "#fff" },
  CANCELLED: { bg: "#6c757d", text: "#fff" },
};

const VettingRequestCard = ({ request, onViewDocuments, onEdit, onUpdateStatus }: VettingRequestCardProps) => {
  const currentStatus = request.status || "PENDING_PAYMENT";

  const badgeStyle = statusVariants[currentStatus] || { bg: "#6c757d", text: "#fff" };

  const planTitle = request.vetting?.title || `Plan #${request.vettingId}`;
  const durationHours = Number((request.vetting as any)?.durationHours ?? 0);
  const durationDays = Number((request.vetting as any)?.durationDays ?? 0) || (durationHours ? Math.round(durationHours / 24) : 0);

  return (
    <Card className="position-relative h-100 w-100 d-flex flex-column">
      <CardBody className="bg-light-subtle d-flex flex-column flex-grow-1">
        {/* Header: Advertiser + Status */}
        <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
          <div className="d-flex align-items-center gap-2">
            {request.advertiser?.avatarUrl ? (
              <Image
                src={formatUrl(request.advertiser.avatarUrl)}
                alt={request.advertiser.name || "Advertiser"}
                width={44}
                height={44}
                className="rounded-circle"
                style={{ objectFit: "cover" }}
              />
            ) : (
              <div
                className="rounded-circle bg-light d-flex align-items-center justify-content-center flex-shrink-0"
                style={{ width: 44, height: 44 }}
              >
                <IconifyIcon icon="solar:user-bold-duotone" className="fs-22 text-muted" />
              </div>
            )}
            <div>
              <div className="fw-semibold text-dark">{request.advertiser?.name || "Advertiser"}</div>
              <div className="text-muted small">
                {request.advertiser?.emailAddress || "-"}
              </div>
            </div>
          </div>
          <Badge style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.text }}>
            {currentStatus.replace(/_/g, " ")}
          </Badge>
        </div>

        {/* Plan */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
          <div>
            <div className="text-muted small mb-1">Vetting Plan</div>
            <div className="fw-bold text-dark">{planTitle}</div>
            <div className="text-muted small mt-1">
              Requested Date:{" "}
              {request.createdAt ? new Date(request.createdAt).toLocaleDateString() : "-"}
            </div>
          </div>
          {durationDays > 0 && (
            <Badge bg="primary" className="text-uppercase">
              {durationDays}d
            </Badge>
          )}
        </div>

        {/* Request meta */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <div>
            <div className="text-muted small mb-1">Amount</div>
            <div className="fw-bold" style={{ color: "#ff6c2f" }}>
              {formatCurrency(Number((request as any)?.amount || (request.vetting as any)?.price || 0))}
            </div>
          </div>
          <div className="text-end">
            <div className="text-muted small mb-1">Duration</div>
            <div className="fw-semibold text-dark">
              {durationHours ? `${durationHours} hrs` : "-"}
            </div>
          </div>
        </div>

        <div className="mt-auto d-flex gap-2">
          {onViewDocuments && (
            <Button
              variant="outline-dark"
              className="border border-secondary-subtle flex-grow-1 d-flex align-items-center justify-content-center gap-1"
              onClick={() => onViewDocuments(request)}
            >
              <IconifyIcon icon="bx:file" className="align-middle" /> Documents
            </Button>
          )}

          {onEdit && (
            <Button
              variant="outline-dark"
              className="border border-secondary-subtle flex-grow-1 d-flex align-items-center justify-content-center gap-1"
              onClick={() => onEdit(request)}
            >
              <IconifyIcon icon="bx:edit" className="align-middle" /> Update
            </Button>
          )}

          {onUpdateStatus && (
            <Button
              variant="primary"
              className="d-flex align-items-center justify-content-center gap-1 flex-grow-1"
              style={{
                backgroundColor: "#003380",
                borderColor: "#003380",
                color: "#ffffff",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#002966";
                e.currentTarget.style.borderColor = "#002966";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#003380";
                e.currentTarget.style.borderColor = "#003380";
              }}
              onClick={() => onUpdateStatus(request)}
            >
              <IconifyIcon icon="bx:refresh" className="align-middle" /> Update Status
            </Button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default VettingRequestCard;

