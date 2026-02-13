"use client";

import { Card, CardBody, Badge, Button, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { currency } from "@/context/constants";
import { formatCurrency } from "@/types/utils";
import { VettingPlanModel } from "@/types/vetting-plan.model";

interface VettingPlanCardProps {
  plan: VettingPlanModel;
  onView?: (id: number) => void;
  onEdit?: (plan: VettingPlanModel) => void;
  onViewRequests?: (id: number) => void;
  onDelete?: (id: number) => void;
}

const VettingPlanCard = ({ plan, onView, onEdit, onViewRequests, onDelete }: VettingPlanCardProps) => {
  return (
    <Card className="position-relative h-100 w-100 d-flex flex-column">
      <CardBody className="bg-light-subtle d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <div>
            <h5 className="mb-1 text-dark fw-bold">{plan.title}</h5>
            <p className="text-muted small mb-0">{plan.description}</p>
          </div>
          <Badge bg="primary" className="text-uppercase">
            {plan.durationDays ? `${plan.durationDays}d` : `${Math.round(plan.durationHours / 24)}d`}
          </Badge>
        </div>

        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <span className="fw-bold fs-20" style={{ color: "#ff6c2f" }}>
            {formatCurrency(plan.price)}
          </span>
          <span className="text-muted small">
            {plan.durationHours} hrs
          </span>
        </div>

        {plan.note && (
          <p className="text-muted small flex-grow-1 mb-3">{plan.note}</p>
        )}

        <div className="mt-auto d-flex gap-2">
          <Dropdown>
            <DropdownToggle as="a" className="btn btn-soft-primary border border-primary-subtle content-none">
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>
            <DropdownMenu>
              {onView && (
                <button className="dropdown-item" onClick={() => onView(plan.id)}>
                  <IconifyIcon icon="bx:show" className="me-2" />
                  View
                </button>
              )}
              {onDelete && (
                <button
                  className="dropdown-item text-danger"
                  onClick={() => onDelete(plan.id)}
                >
                  <IconifyIcon icon="bx:trash" className="me-2" />
                  Delete
                </button>
              )}
            </DropdownMenu>
          </Dropdown>

          {onEdit && (
            <Button
              variant="outline-dark"
              className="border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 flex-grow-1"
              onClick={() => onEdit(plan)}
            >
              <IconifyIcon icon="bx:edit" className="align-middle" />
              Edit
            </Button>
          )}

          {onViewRequests && (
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
              onClick={() => onViewRequests(plan.id)}
            >
              <IconifyIcon icon="bx:edit" className="align-middle me-1" />
              View Requests
            </Button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default VettingPlanCard;

