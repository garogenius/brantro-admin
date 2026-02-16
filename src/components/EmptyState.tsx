"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card } from "react-bootstrap";

interface EmptyStateProps {
  title?: string;
  message?: string;
  description?: string; // some files use description instead of message
  icon?: string;
  height?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function EmptyState({
  title = "No Data Found",
  message = "There is nothing to display here yet.",
  description,
  icon = "bx:error",
  height = 250,
  action,
}: EmptyStateProps) {
  const displayMessage = description || message;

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
        <p className="text-muted small mt-1">{displayMessage}</p>

        {action && (
          <button
            className="btn btn-primary btn-sm mt-3"
            onClick={action.onClick}
          >
            {action.label}
          </button>
        )}
      </div>
    </Card>
  );
}
