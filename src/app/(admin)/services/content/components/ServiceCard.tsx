"use client";

import React from "react";
import { Button, Card, CardBody, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Service } from "@/types/service.model";
import Image from "next/image";
import Link from "next/link";
import { formatCurrency, formatUrl } from "@/types/utils";

interface ServiceCardProps {
  service: Service;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onEdit, onDelete, onView }) => {
  const { id, title, thumbnail, type, price, durationDays, tags } = service;
  return (
    <Card className="h-100 w-100 d-flex flex-column position-relative">
      <Image
        src={thumbnail ? formatUrl(thumbnail) : `https://picsum.photos/seed/service-${id}/500/300`}
        alt={title}
        className="img-fluid"
        width={500}
        height={300}
      />

      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1">
        {/* Title */}
        <div className="d-flex justify-content-between align-items-start gap-2">
          <Link href={`/services/${id}`} className="text-dark fw-medium fs-16">
            {title}
          </Link>
        </div>

        {/* Price & duration */}
        <h4 className="fw-semibold text-dark mt-2 d-flex align-items-center gap-2">
          {typeof price !== 'undefined' ? formatCurrency(price) : 0}
          <span className="text-muted">/ {durationDays} days</span>
        </h4>

        {/* Tags */}
        {tags && (
          <div className="text-muted mt-2 fs-14 text-truncate" title={tags}>
            {tags.split(',').slice(0,3).map((t, i) => (
              <span key={i} className="me-2">#{t.trim()}</span>
            ))}
          </div>
        )}

        {/* Footer actions */}
        <div className="mt-3 d-flex gap-2 mt-auto">
          <Dropdown>
            <DropdownToggle
              as={"a"}
              className="btn btn-soft-primary border border-primary-subtle content-none"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>
            <DropdownMenu>
              <Link href={`/services/update/${id}`} className="dropdown-item">
                Update
              </Link>
              <Link href={`/services/${id}`} className="dropdown-item">
                Overview
              </Link>
              <button onClick={() => onDelete && onDelete(id)} className="dropdown-item text-danger">
                Delete
              </button>
            </DropdownMenu>
          </Dropdown>
          <button
            onClick={() => onView && onView(id)}
            className="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 w-100"
          >
            <IconifyIcon icon="bx:show" className="align-middle" /> View
          </button>
        </div>

        {/* Top-right type badge */}
        <span className="position-absolute top-0 end-0 p-3">
          <span className="badge bg-primary text-light text-uppercase">{String(type || "").toString()}</span>
        </span>
      </CardBody>
    </Card>
  );
};

export default ServiceCard;
