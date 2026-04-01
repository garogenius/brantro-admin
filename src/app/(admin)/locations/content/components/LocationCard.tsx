"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Image from "next/image";
import Link from "next/link";
import { Button, Card, CardBody, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import { formatCurrency, formatUrl } from "@/types/utils";
import { getStatusBadge } from "@/utils/other";
import { LocationModel } from "@/types/location.model";

interface LocationCardProps {
  location: LocationModel;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}

const LocationCard = ({ location, onDelete, onView }: LocationCardProps) => {
  const { id, title, address, thumbnail, baseRateAmount, rateUnit, city, state, country } = location;
  const availableCount = (() => {
    const v = (location as any)?.availableSlots;
    if (typeof v === "number") return v;
    if (v && typeof v === "object") return Object.keys(v).length;
    return undefined;
  })();

  return (
    <Card className="h-100 w-100 d-flex flex-column">
      <Image
        src={thumbnail ? formatUrl(thumbnail) : `https://picsum.photos/seed/location-${id}/500/300`}
        alt={title}
        className="w-100 rounded-top"
        style={{ height: "220px", objectFit: "cover" }}
        width={500}
        height={300}
      />
      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <Link href={`/locations/${id}`} className="text-dark fw-medium fs-16">
            {title}
          </Link>
          {location as any && (location as any).owner?.status && getStatusBadge((location as any).owner.status)}
        </div>

        {(address || city || state || country) && (
          <p className="mb-0 text-muted mt-1">
            {[address, city, state, country].filter(Boolean).join(", ")}
          </p>
        )}

        {/* Rating, Likes & Reach */}
        <div className="d-flex align-items-center justify-content-between mt-2">
          <div className="d-flex align-items-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => {
              const rating = Number((location as any)?.averageRating ?? 0);
              const filled = i < Math.round(rating);
              return (
                <IconifyIcon
                  key={i}
                  icon={filled ? "solar:star-bold" : "solar:star-linear"}
                  className={filled ? "text-warning" : "text-muted"}
                />
              );
            })}
            <span className="small text-muted">{Number((location as any)?.averageRating ?? 0).toFixed(1)}</span>
            <span className="ms-2 d-inline-flex align-items-center gap-1 small text-muted">
              <IconifyIcon icon="solar:heart-bold" className="text-danger" />
              {(location as any)?.totalLikes ?? 0}
            </span>
          </div>
          {(location as any)?.estimatedReach !== undefined && (location as any)?.estimatedReach !== null && (
            <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-2 py-1 fs-12">
              <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="me-1 align-middle" />
              Reach: {Array.isArray((location as any).estimatedReach) ? (location as any).estimatedReach[0]?.toLocaleString() : (location as any).estimatedReach?.toLocaleString()}
            </span>
          )}
        </div>

        {/* Base Rate */}
        {typeof location.baseRateAmount !== "undefined" && location.baseRateAmount > 0 && (
          <p className="mb-0 text-primary small fw-medium">
            Base Rate: {formatCurrency(location.baseRateAmount)}
          </p>
        )}

        {/* Price using Template formatter */}

        <h4 className="fw-semibold text-dark mt-2 d-flex align-items-center gap-2">
          ₦{baseRateAmount !== undefined && baseRateAmount !== null ? Number(baseRateAmount).toLocaleString() : "0.0"} 
          <span className="text-muted">/ {rateUnit ? rateUnit.toString().toLowerCase() : "day"}</span>
        </h4>

        {(typeof location.totalSlots !== 'undefined' || typeof location.bookedSlots !== 'undefined' || typeof availableCount !== 'undefined') && (
          <div className="text-muted mt-2 fs-14">
            {typeof location.totalSlots !== 'undefined' && <span className="me-3">Total: {location.totalSlots}</span>}
            {typeof location.bookedSlots !== 'undefined' && <span className="me-3">Booked: {location.bookedSlots}</span>}
            {typeof availableCount !== 'undefined' && <span>Available: {availableCount}</span>}
          </div>
        )}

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
              <Link href={`/locations/update/${id}`} className="dropdown-item">
                Update
              </Link>
              <Link href={`/locations/${id}`} className="dropdown-item">
                Overview
              </Link>
              <button onClick={() => onDelete && onDelete(id)} className="dropdown-item text-danger">
                Delete
              </button>
            </DropdownMenu>
          </Dropdown>
          <div className="position-relative flex-grow-1 w-100">
            <Link
              href={`/ads-slots?locationId=${id}&locationName=${encodeURIComponent(title)}&type=${encodeURIComponent(location.type || "BILLBOARD")}`}
              className="btn w-100 d-flex align-items-center justify-content-center gap-1"
              style={{
                backgroundColor: '#003380',
                borderColor: '#003380',
                color: '#ffffff',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#002966';
                e.currentTarget.style.borderColor = '#002966';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#003380';
                e.currentTarget.style.borderColor = '#003380';
              }}
            >
              <IconifyIcon icon="solar:layers-bold-duotone" className="align-middle fs-18" /> View Slots
            </Link>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
              style={{ fontSize: '10px', padding: '4px 6px', backgroundColor: '#ff6c2f', color: '#fff' }}
            >
              {((location as any)?.totalAdSlots ?? 0) > 99 ? '99+' : ((location as any)?.totalAdSlots ?? 0)}
            </span>
          </div>
        </div>
      </CardBody>
      <span className="position-absolute top-0 end-0 p-3">
        <span className="badge text-light text-uppercase" style={{ backgroundColor: '#003380' }}>
          {String(location.type || "").toString()}
        </span>
      </span>
    </Card>
  );
};

export default LocationCard;
