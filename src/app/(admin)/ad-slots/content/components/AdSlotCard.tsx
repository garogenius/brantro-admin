"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency, formatUrl } from "@/types/utils";
import Link from "next/link";
import Image from "next/image";
import { Card, CardBody, Button, Badge, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import { AdSlotModel } from "@/types/ad-slot.model";
import { getStatusBadge } from "@/utils/other";

interface AdSlotCardProps {
  slot: AdSlotModel;
  onView?: (slot: AdSlotModel) => void;
  onEdit?: (slot: AdSlotModel) => void;
  onDelete?: (id: number) => void;
}

const AdSlotCard = ({ slot, onView, onEdit, onDelete }: AdSlotCardProps) => {
  const { id, platforms, contentTypes, price, duration, audienceSize, partnerType, status, maxRevisions, title, features, thumbnailUrl } = slot;

  // Handle platforms as array
  const platformArray = Array.isArray(platforms)
    ? platforms
    : (platforms ? [platforms] : []);

  // Handle contentTypes as array
  const contentTypeValue = Array.isArray(contentTypes)
    ? (contentTypes.length > 0 ? contentTypes.join(', ') : null)
    : contentTypes;

  const getPlatformIcon = (platform?: string | null) => {
    if (!platform) return 'bx:link';
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return 'bxl:instagram';
    if (platformLower.includes('facebook')) return 'bxl:facebook';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return 'bxl:twitter';
    if (platformLower.includes('tiktok')) return 'bxl:tiktok';
    if (platformLower.includes('youtube')) return 'bxl:youtube';
    if (platformLower.includes('linkedin')) return 'bxl:linkedin';
    if (platformLower.includes('snapchat')) return 'bxl:snapchat';
    return 'bx:link';
  };

  const getPlatformColor = (platform?: string | null) => {
    if (!platform) return '#6c757d';
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return '#E4405F';
    if (platformLower.includes('facebook')) return '#1877F2';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return '#1DA1F2';
    if (platformLower.includes('tiktok')) return '#000000';
    if (platformLower.includes('youtube')) return '#FF0000';
    if (platformLower.includes('linkedin')) return '#0A66C2';
    if (platformLower.includes('snapchat')) return '#FFFC00';
    return '#6c757d';
  };

  const formatPartnerType = (type: string) => {
    if (!type) return "N/A";
    return type
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  // Get first 2 platforms for icon display
  const displayPlatforms = platformArray.slice(0, 2);

  const isOfflineType = ['BILLBOARD', 'WALL', 'DIGITAL_SCREEN', 'NEWSPAPER', 'MAGAZINE', 'TV_STATION', 'RADIO_STATION', 'PODCAST', 'TRANSIT'].some(t => partnerType?.toUpperCase().includes(t));

  // Display platform text - show first platform or all if multiple
  const displayPlatformText = isOfflineType
    ? (slot as any).location?.name || formatPartnerType(partnerType)
    : platformArray.length > 0
      ? platformArray.length > 1 ? `${platformArray[0]} +${platformArray.length - 1}` : platformArray[0]
      : 'N/A';


  return (
    <Card className="position-relative h-100 w-100 d-flex flex-column">

      <CardBody className="bg-light-subtle d-flex flex-column flex-grow-1">
        {/* Platform with Icons and Status */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <div className="d-flex align-items-center gap-2">
            {displayPlatforms.length > 0 && !isOfflineType ? (
              displayPlatforms.map((platform, index) => (
                <IconifyIcon
                  key={index}
                  icon={getPlatformIcon(platform)}
                  className="fs-24"
                  style={{ color: getPlatformColor(platform) }}
                />
              ))
            ) : (
              <IconifyIcon
                icon={isOfflineType ? "bx:map" : "bx:link"}
                className="fs-24"
                style={{ color: isOfflineType ? '#003380' : '#6c757d' }}
              />
            )}
            <span className="text-dark fw-semibold fs-18">{displayPlatformText}</span>
          </div>
          {getStatusBadge(status)}
        </div>

        {/* Title */}
        <div className="mb-2">
          <h5 className="text-dark fw-bold mb-0">{title}</h5>
        </div>

        {/* Content Type and Type - Same Line */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <span className="text-muted">{isOfflineType ? (slot as any).coverageArea || formatPartnerType(partnerType) : (contentTypeValue || 'N/A')}</span>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Type:</span>
            <span className="text-dark fw-medium small">{formatPartnerType(partnerType)}</span>
          </div>
        </div>

        {/* Price and Duration - Side by Side in Orange */}
        <div className="mb-3 d-flex align-items-center justify-content-between gap-3">
          <span
            className="fw-bold fs-20"
            style={{
              color: "#ff6c2f",
            }}
          >
            {formatCurrency(Number(price))}
          </span>
          <span
            className="fw-semibold fs-16"
            style={{
              color: "#ff6c2f",
            }}
          >
            {duration}
          </span>
        </div>

        {/* Max Revisions and Audience - Single Line */}
        <div className="mb-2 d-flex align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Max Revisions:</span>
            <span className="text-dark fw-bold fs-16">{maxRevisions}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Audience:</span>
            <span className="text-dark fw-bold fs-16">{audienceSize}</span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="mb-3 d-flex align-items-center gap-2">
          <span className="text-muted small">Total Orders:</span>
          <span className="text-dark fw-bold fs-16">{(slot as any)?.totalOrders ?? (slot as any)?.ordersCount ?? 0}</span>
        </div>

        {/* Action buttons */}
        <div className="mt-auto d-flex gap-2">
          <Dropdown>
            <DropdownToggle as={"a"} className="btn btn-soft-primary border border-primary-subtle content-none">
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>
            <DropdownMenu>
              {onDelete && (
                <button className="dropdown-item text-danger" onClick={() => onDelete(id)}>
                  <IconifyIcon icon="bx:trash" className="me-2" />
                  Delete
                </button>
              )}
            </DropdownMenu>
          </Dropdown>
          <div className="position-relative flex-grow-1">
            <Link
              href={`/ad-campaigns?adSlotId=${id}&slotName=${encodeURIComponent(title)}`}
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
              <IconifyIcon icon="solar:cart-large-bold-duotone" className="align-middle fs-18" /> View Orders
            </Link>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
              style={{ fontSize: '10px', padding: '4px 6px', backgroundColor: '#ff6c2f', color: '#fff' }}
            >
              {((slot as any)?.totalOrders ?? (slot as any)?.ordersCount ?? 0) > 99 ? '99+' : ((slot as any)?.totalOrders ?? (slot as any)?.ordersCount ?? 0)}
            </span>
          </div>
          {onEdit && (
            <Button
              variant="primary"
              className="d-flex align-items-center justify-content-center gap-1 flex-grow-1"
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
              onClick={() => onEdit(slot)}
            >
              <IconifyIcon icon="bx:edit" className="align-middle" /> Update
            </Button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default AdSlotCard;

