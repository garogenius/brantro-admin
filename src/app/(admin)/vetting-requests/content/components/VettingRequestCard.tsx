"use client";

import { Card, CardBody, Button, Badge, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { VettingRequestModel } from "@/types/vetting-request.model";
import { formatCurrency } from "@/types/utils";

interface AdminAction {
  label: string;
  type: string;
}

interface VettingRequestCardProps {
  request: VettingRequestModel;
  onView?: (id: number) => void;
  onEdit?: (request: VettingRequestModel) => void;
  adminActions?: AdminAction[];
  onAdminAction?: (type: string, request: VettingRequestModel) => void;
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

const VettingRequestCard = ({ request, onView, onEdit, adminActions, onAdminAction }: VettingRequestCardProps) => {
  const currentStatus = request.status || "PENDING_PAYMENT";

  const badgeStyle = statusVariants[currentStatus] || { bg: "#6c757d", text: "#fff" };

  const handleAdminAction = (type: string) => {
    if (onAdminAction) {
      onAdminAction(type, request);
    }
  };

  return (
    <Card className="position-relative h-100">
      <CardBody className="d-flex flex-column h-100">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="mb-1">{request.vetting?.title || `Plan #${request.vettingId}`}</h5>
            <p className="text-muted small mb-1">
              Request #{request.id} • {request.advertiser?.name || "Advertiser"}
            </p>
          </div>
          <Badge style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.text }}>
            {currentStatus.replace(/_/g, " ")}
          </Badge>
        </div>

        <p className="text-muted small mb-1">Amount</p>
        <p className="fw-bold mb-3">{formatCurrency(Number(request.amount || request.vetting?.price || 0))}</p>

        <p className="text-muted small mb-1">Documents</p>
        <p className="fw-medium mb-3">{request.documents?.length || 0} document{request.documents?.length === 1 ? "" : "s"}</p>

        <div className="mt-auto d-flex gap-2 flex-wrap">
          {onView && (
            <Button
              variant="outline-dark"
              size="sm"
              className="flex-grow-1"
              onClick={() => onView?.(request.id)}
            >
              <IconifyIcon icon="bx:show" className="me-1" /> View
            </Button>
          )}
          {onEdit && (
            <Button
              variant="primary"
              size="sm"
              className="flex-grow-1"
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
              onClick={() => onEdit(request)}
            >
              <IconifyIcon icon="bx:pen" className="me-1" /> Update
            </Button>
          )}

          {adminActions && adminActions.length > 0 && (
            <Dropdown>
              <DropdownToggle as="a" className="btn btn-soft-primary border border-primary-subtle">
                <IconifyIcon icon="bx:dots-horizontal-rounded" />
              </DropdownToggle>
              <DropdownMenu>
                {adminActions.map((action) => (
                  <button
                    key={action.type}
                    className="dropdown-item"
                    onClick={() => handleAdminAction(action.type)}
                  >
                    {action.label}
                  </button>
                ))}
              </DropdownMenu>
            </Dropdown>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default VettingRequestCard;

