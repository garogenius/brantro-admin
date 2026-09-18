"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency, formatUrl, stripHtml } from "@/types/utils";
import { Card, CardBody, Badge, ProgressBar } from "react-bootstrap";
import { ServiceOrderModel } from "@/types/service-order.model";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface ServiceOrderCardProps {
  order: ServiceOrderModel;
  onView?: (id: number) => void;
  onSubmitRequirements?: (id: number) => void;
  onSubmitDelivery?: (id: number) => void;
  onComplete?: (id: number) => void;
  onAccept?: (id: number) => void;
  onUpdateProgress?: (id: number) => void;
}

const ServiceOrderCard = ({
  order,
  onView,
  onSubmitRequirements,
  onSubmitDelivery,
  onComplete,
  onAccept,
  onUpdateProgress,
}: ServiceOrderCardProps) => {
  const router = useRouter();
  const { id, amount, status, buyer, creator, services, createdAt, paymentRef, currency, method, remark } = order;
  const items = (order as any).items;
  // API returns 'user' for buyer, fallback to 'buyer'
  const buyerData = (order as any).user || buyer;

  // Get first service for display - check both services and items array
  const primaryService = (services && services.length > 0)
    ? services[0]
    : (items && items.length > 0 ? items[0].service : null);
  const serviceThumbnail = primaryService?.thumbnail;
  const serviceTitle = primaryService?.title;
  const serviceType = primaryService?.type;
  const serviceDeliveryTime = primaryService?.deliveryTime || (order as any).deliveryTime;

  // Format service type for display
  const formatServiceType = (type: string | undefined): string => {
    if (!type) return '';
    return type.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  };

  // Calculate service progress percentage
  const calculateProgress = (): number => {
    if (typeof (order as any).progress?.percent === "number") return (order as any).progress.percent;
    if (typeof (order as any).percent === "number") return (order as any).percent;
    if (items && items.length > 0) {
      const totalPercent = items.reduce((acc: number, item: any) => acc + (item.progress?.percent ?? item.percent ?? 0), 0);
      return Math.round(totalPercent / items.length);
    }
    if (status === "COMPLETED") return 100;
    if (status === "SUBMITTED") return 90;
    if (status === "CANCELLED") return 0;
    return 0;
  };

  const progressPercent = calculateProgress();
  const progressRemark = (order as any).progress?.remark || (items && items.length > 0 ? items[0]?.progress?.remark : null);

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
      {/* Service Thumbnail or Icon */}
      <div className="position-relative bg-light rounded-top overflow-hidden" style={{ height: 120 }}>
        {serviceThumbnail ? (
          <Image
            src={formatUrl(serviceThumbnail)}
            alt={serviceTitle || "Service"}
            fill
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
            <IconifyIcon icon="solar:case-round-bold-duotone" className="fs-1" />
          </div>
        )}
      </div>

      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1 p-3">
        {/* Service Title and Total Amount - Side by Side */}
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <div className="flex-grow-1">
            {serviceTitle && (
              <h6 className="text-dark fw-semibold mb-1" style={{ fontSize: '15px', lineHeight: '1.3' }}>
                {serviceTitle}
              </h6>
            )}
            {serviceType && (
              <Badge bg="light" text="dark" className="small px-2 py-1">
                {formatServiceType(serviceType)}
              </Badge>
            )}
            {primaryService?.description && (
              <div
                className="text-muted small mt-1 text-truncate-2"
                style={{
                  fontSize: '12px',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}
              >
                {stripHtml(primaryService.description)}
              </div>
            )}
          </div>
          <div className="text-end flex-shrink-0">
            <div className="text-muted small mb-1">Total Amount</div>
            <div className="d-flex align-items-baseline gap-1 justify-content-end">
              <span className="text-muted small">{currency || 'NGN'}</span>
              <h4 className="mb-0 fw-bold text-dark" style={{ fontSize: '20px' }}>{formatCurrency(amount)}</h4>
            </div>
          </div>
        </div>

        {/* Payment Method and Delivery Days */}
        <div className="mb-2 d-flex justify-content-between align-items-center">
          {method && (
            <div className="d-flex align-items-center gap-1">
              <IconifyIcon icon="solar:card-bold-duotone" className="fs-14" style={{ color: '#003380' }} />
              <div>
                <div className="text-muted small" style={{ fontSize: '11px' }}>Payment</div>
                <div className="text-dark fw-medium small">{method}</div>
              </div>
            </div>
          )}
          {serviceDeliveryTime && (
            <div className="text-end">
              <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Delivery</div>
              <div className="d-flex align-items-center gap-1 justify-content-end">
                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-18" style={{ color: '#003380' }} />
                <h5 className="mb-0 fw-bold text-dark" style={{ fontSize: '18px' }}>{serviceDeliveryTime} {primaryService?.deliveryTimeUnit || (order as any).deliveryTimeUnit || 'Days'}</h5>
              </div>
            </div>
          )}
        </div>

        {/* Remark - Compact */}
        {remark && (
          <div className="mb-2">
            <div className="d-flex align-items-start gap-1">
              <IconifyIcon icon="solar:notes-bold-duotone" className="fs-14 mt-1" style={{ color: '#003380' }} />
              <div className="flex-grow-1">
                <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Note</div>
                <div className="text-dark small">{remark}</div>
              </div>
            </div>
          </div>
        )}

        {/* Creator Info - Compact */}
        {creator && (
          <div className="mb-2">
            <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Creator</div>
            <div className="d-flex align-items-center gap-2">
              {creator.avatarUrl ? (
                <Image
                  src={formatUrl(creator.avatarUrl)}
                  alt={creator.name || "Creator"}
                  width={40}
                  height={40}
                  className="rounded-circle"
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div className="rounded-circle bg-light-subtle d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
                  <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-18" />
                </div>
              )}
              <div className="flex-grow-1">
                <Link
                  href={`/user/details?id=${creator.id}`}
                  className="text-dark fw-medium small text-decoration-none d-inline-block"
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: '13px' }}
                >
                  {creator.name}
                  <IconifyIcon icon="bx:show" className="ms-1 fs-12" style={{ color: '#003380' }} />
                </Link>
                <div className="d-flex align-items-center gap-2 mt-1">
                  <div className="d-flex align-items-center gap-1">
                    <div className="d-flex align-items-center" style={{ gap: '1px' }}>
                      {Array.from({ length: 5 }).map((_, i) => {
                        const rating = Number((creator as any)?.averageRating ?? 0);
                        const filled = i < Math.round(rating);
                        return (
                          <IconifyIcon
                            key={i}
                            icon={filled ? "solar:star-bold" : "solar:star-linear"}
                            className={filled ? "text-warning" : "text-muted"}
                            style={{ fontSize: '10px' }}
                          />
                        );
                      })}
                    </div>
                    <span className="text-muted" style={{ fontSize: '10px' }}>
                      {Number((creator as any)?.averageRating ?? 0).toFixed(1)}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <IconifyIcon
                      icon="solar:heart-bold"
                      className="text-danger"
                      style={{ fontSize: '11px' }}
                    />
                    <span className="text-muted" style={{ fontSize: '10px' }}>
                      {(creator as any)?.totalLikes ?? 0}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Date and Reference - Compact */}
        <div className="mb-2">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="text-muted small" style={{ fontSize: "11px" }}>Service Progress</span>
            <span className="fw-semibold text-dark small" style={{ fontSize: "12px" }}>{progressPercent}%</span>
          </div>
          <ProgressBar
            now={progressPercent}
            variant={progressPercent === 100 ? "success" : progressPercent >= 50 ? "info" : "primary"}
            style={{ height: "6px", borderRadius: "3px" }}
          />
          {progressRemark && (
            <div className="text-muted text-truncate mt-1" style={{ fontSize: "10px" }}>
              Update: {progressRemark}
            </div>
          )}
        </div>

        <div className="mt-auto pt-2 border-top">
          <div className="d-flex align-items-center justify-content-between">
            <div className="text-muted small">
              {new Date(createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            {paymentRef && (
              <div className="text-muted small">Ref: {paymentRef}</div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-3 d-flex gap-2 mt-auto">
          {["PENDING", "PAID"].includes(status) && !order.requirements && onSubmitRequirements && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSubmitRequirements(id);
              }}
              className="btn d-flex align-items-center justify-content-center gap-1 flex-grow-1"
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
              <IconifyIcon icon="bx:file" className="align-middle" /> Submit Requirements
            </button>
          )}
          {["PENDING", "PAID", "REQUIREMENTS_SUBMITTED"].includes(status) && onAccept && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAccept(id);
              }}
              className="btn btn-success d-flex align-items-center justify-content-center gap-1 flex-grow-1"
            >
              <IconifyIcon icon="bx:check" className="align-middle" /> Accept
            </button>
          )}
          {(["IN_PROGRESS", "ACCEPTED"].includes(status) || (order as any).items?.some((item: any) => ["IN_PROGRESS", "ACCEPTED"].includes(item.status))) && onUpdateProgress && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpdateProgress(id);
              }}
              className="btn btn-info text-white d-flex align-items-center justify-content-center gap-1 flex-grow-1"
            >
              <IconifyIcon icon="bx:line-chart" className="align-middle" /> Progress
            </button>
          )}
          {(["IN_PROGRESS", "ACCEPTED"].includes(status) || (order as any).items?.some((item: any) => ["IN_PROGRESS", "ACCEPTED"].includes(item.status))) && onSubmitDelivery && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSubmitDelivery(id);
              }}
              className="btn btn-info text-white d-flex align-items-center justify-content-center gap-1 flex-grow-1"
            >
              <IconifyIcon icon="bx:upload" className="align-middle" /> Delivery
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




