"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card } from "react-bootstrap";

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: string;
  height?: number;
  action?: any;
}

export default function EmptyState({
  title = "No Data Found",
  message = "There is nothing to display here yet.",
  icon = "bx:error",
  height = 250,
  action,
}: EmptyStateProps) {
  return (
    <Card
      className="border-0 bg-light-subtle shadow-sm text-center d-flex align-items-center justify-content-center"
      style={{ minHeight: height }}
    >
      <div className="py-4 px-3">
        <div
          className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle"
          style={{ width: 70, height: 70 }}
        >
          <IconifyIcon
            icon={icon}
            className="fs-1 text-primary fade-in"
            height={35}
            width={35}
          />
        </div>
        <h5 className="mt-3 fw-semibold text-dark">{title}</h5>
        <p className="text-muted small mt-1">{message}</p>

        {action && action.label && action.onClick && (
          <button className="btn btn-primary" onClick={action?.onClick}>
            {action?.label}
          </button>
        )}
      </div>
    </Card>
  );
}
