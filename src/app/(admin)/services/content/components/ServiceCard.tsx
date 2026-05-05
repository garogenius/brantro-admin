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
  const { id, title, thumbnail, type, price, deliveryTime, deliveryTimeUnit, durationDays, estimatedReach, pricingUnit, tags } = service;

  // Convert service type enum to user-friendly text
  const getFriendlyTypeName = (serviceType: string): string => {
    const typeMap: Record<string, string> = {
      // Design Services
      LOGO_DESIGN: "Logo Design",
      BRAND_IDENTITY: "Brand Identity",
      BRAND_GUIDELINES: "Brand Guidelines",
      BANNER_DESIGN: "Banner Design",
      FLYER_DESIGN: "Flyer Design",
      POSTER_DESIGN: "Poster Design",
      UI_UX_DESIGN: "UI/UX Design",
      PACKAGING_DESIGN: "Packaging Design",
      PRINT_DESIGN: "Print Design",

      // Writing Services
      CAPTION_WRITING: "Caption Writing",

      // Video Services
      VIDEO_AD: "Video Ad",
      VIDEO_EDITING: "Video Editing",
      MOTION_GRAPHICS: "Motion Graphics",
      ANIMATED_AD: "Animated Ad",
      SHORT_FORM_VIDEO: "Short Form Video",
      LONG_FORM_VIDEO: "Long Form Video",
      EXPLAINER_VIDEO: "Explainer Video",

      // UGC Services
      UGC_VIDEO: "UGC Video",
      UGC_PHOTO: "UGC Photo",
      PRODUCT_REVIEW: "Product Review",
      TESTIMONIAL_VIDEO: "Testimonial Video",
      LIFESTYLE_CONTENT: "Lifestyle Content",
      UNBOXING_VIDEO: "Unboxing Video",

      // Audio Services
      VOICE_OVER: "Voice Over",
      AUDIO_AD: "Audio Ad",
      JINGLE_PRODUCTION: "Jingle Production",
      SOUND_DESIGN: "Sound Design",
    };

    return typeMap[serviceType] || serviceType.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };
  return (
    <Card className="h-100 w-100 d-flex flex-column position-relative">
      <div className="position-relative w-100 overflow-hidden" style={{ height: '200px', backgroundColor: '#f8f9fa' }}>
        <Image
          src={thumbnail ? formatUrl(thumbnail) : '/favicon.png'}
          alt={title}
          fill
          className="shadow-sm"
          style={{ objectFit: 'cover' }}
        />
      </div>

      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1">
        {/* Title */}
        <div className="d-flex justify-content-between align-items-start gap-2">
          <Link href={`/services/${id}`} className="text-dark fw-medium fs-16">
            {title}
          </Link>
        </div>

        {/* Rating & Likes */}
        <div className="d-flex align-items-center gap-3 mt-2">
          {/* Rating Section */}
          <div className="d-flex align-items-center gap-1">
            <div className="d-flex align-items-center" style={{ gap: '2px' }}>
              {Array.from({ length: 5 }).map((_, i) => {
                const rating = Number((service as any)?.averageRating ?? 0);
                const filled = i < Math.round(rating);
                return (
                  <IconifyIcon
                    key={i}
                    icon={filled ? "solar:star-bold" : "solar:star-linear"}
                    className={filled ? "text-warning" : "text-muted"}
                    style={{ fontSize: '14px' }}
                  />
                );
              })}
            </div>
            <span className="small text-muted fw-medium ms-1" style={{ fontSize: '13px' }}>
              {Number((service as any)?.averageRating ?? 0).toFixed(1)}
            </span>
          </div>

          {/* Likes Section */}
          <div className="d-flex align-items-center gap-1">
            <IconifyIcon
              icon="solar:heart-bold"
              className="text-danger"
              style={{ fontSize: '15px' }}
            />
            <span className="small text-muted fw-medium" style={{ fontSize: '13px' }}>
              {(service as any)?.totalLikes ?? 0}
            </span>
          </div>
        </div>

        {/* Reach & Delivery */}
        <div className="d-flex align-items-center justify-content-between mt-2">
          <div className="d-flex align-items-center gap-1">
            <IconifyIcon
              icon="solar:users-group-rounded-bold-duotone"
              className="text-primary"
              style={{ fontSize: '16px' }}
            />
            <span className="small text-muted fw-medium" style={{ fontSize: '13px' }}>
              {estimatedReach ? Number(estimatedReach).toLocaleString() : '0'} Reach
            </span>
          </div>
          <div className="d-flex align-items-center gap-1">
            <IconifyIcon
              icon="solar:calendar-bold-duotone"
              className="text-primary"
              style={{ fontSize: '16px' }}
            />
            <span className="small text-muted fw-medium" style={{ fontSize: '13px' }}>
              {deliveryTime || 0} {deliveryTimeUnit || 'Days'}
            </span>
          </div>
        </div>

        {/* Price & duration */}
        <h4 className="fw-semibold text-dark mt-2 d-flex align-items-center gap-2">
          {typeof price !== 'undefined' ? formatCurrency(price) : 0}
          <span className="text-muted">
            / {service.pricingUnit || `${service.deliveryTime || durationDays || 0} ${service.deliveryTimeUnit || 'days'}`}
          </span>
        </h4>

        {/* Tags */}
        {tags && (
          <div className="text-muted mt-2 fs-14 text-truncate" title={Array.isArray(tags) ? tags.join(', ') : tags}>
            {(Array.isArray(tags) ? tags : tags.split(',')).slice(0, 3).map((t, i) => (
              <span key={i} className="me-2">#{String(t).trim()}</span>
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
                <IconifyIcon icon="bx:edit" className="me-2" />
                Update
              </Link>
              <Link href={`/services/${id}`} className="dropdown-item">
                <IconifyIcon icon="bx:show" className="me-2" />
                View
              </Link>
              <button onClick={() => onDelete && onDelete(id)} className="dropdown-item text-danger">
                <IconifyIcon icon="bx:trash" className="me-2" />
                Delete
              </button>
            </DropdownMenu>
          </Dropdown>
          <div className="position-relative flex-grow-1 w-100">
            <Link
              href={`/service-orders?serviceId=${id}&serviceName=${encodeURIComponent(title)}`}
              className="btn d-flex align-items-center justify-content-center gap-1 w-100"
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
              <IconifyIcon icon="bx:shopping-bag" className="align-middle" /> View Orders
            </Link>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
              style={{ fontSize: '10px', padding: '4px 6px', backgroundColor: '#ff6c2f', color: '#fff' }}
            >
              {((service as any)?.totalOrders ?? (service as any)?.ordersCount ?? 0) > 99 ? '99+' : ((service as any)?.totalOrders ?? (service as any)?.ordersCount ?? 0)}
            </span>
          </div>
        </div>

        {/* Top-right type badge */}
        <span className="position-absolute top-0 end-0 p-3">
          <span className="badge text-light" style={{ backgroundColor: '#003380' }}>{getFriendlyTypeName(type || "")}</span>
        </span>
      </CardBody>
    </Card>
  );
};

export default ServiceCard;
