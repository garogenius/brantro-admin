"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency } from "@/types/utils";
import { Card, CardBody, Button, Badge, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import { AdSlotModel } from "@/types/ad-slot.model";

interface AdSlotCardProps {
  slot: AdSlotModel;
  onView?: (slot: AdSlotModel) => void;
  onEdit?: (slot: AdSlotModel) => void;
  onDelete?: (id: number) => void;
}

const AdSlotCard = ({ slot, onView, onEdit, onDelete }: AdSlotCardProps) => {
  const { id, platform, contentType, price, duration, audienceSize, partnerType, status, maxRevisions } = slot;

  // Handle platform as string or array
  const platformArray = Array.isArray(platform) 
    ? platform 
    : (platform ? [platform] : []);
  
  // Handle contentType as string or array
  const contentTypeValue = Array.isArray(contentType)
    ? (contentType.length > 0 ? contentType.join(', ') : null)
    : contentType;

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

  const formatAudience = (audience: string | number): string => {
    const num = typeof audience === 'string' ? parseFloat(audience.replace(/[^0-9.]/g, '')) : audience;
    if (isNaN(num)) return audience.toString();
    
    if (num >= 1000000) {
      const millions = num / 1000000;
      return millions % 1 === 0 ? `${millions.toFixed(0)}M` : `${millions.toFixed(1)}M`;
    } else if (num >= 1000) {
      const thousands = num / 1000;
      return thousands % 1 === 0 ? `${thousands.toFixed(0)}k` : `${thousands.toFixed(1)}k`;
    }
    return num.toString();
  };

  // Get first 2 platforms for icon display
  const displayPlatforms = platformArray.slice(0, 2);
  
  // Display platform text - show first platform or all if multiple
  const displayPlatformText = platformArray.length > 0
    ? platformArray.length > 1 ? `${platformArray[0]} +${platformArray.length - 1}` : platformArray[0]
    : 'N/A';

  return (
    <Card className="position-relative h-100 w-100 d-flex flex-column">
      <CardBody className="bg-light-subtle d-flex flex-column flex-grow-1">
        {/* Platform with Icons and Status */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <div className="d-flex align-items-center gap-2">
            {displayPlatforms.length > 0 ? (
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
                icon="bx:link"
                className="fs-24"
                style={{ color: '#6c757d' }}
              />
            )}
            <span className="text-dark fw-semibold fs-18">{displayPlatformText}</span>
          </div>
          <Badge style={status === 'ACTIVE' ? { backgroundColor: '#198754', color: '#fff' } : status === 'INACTIVE' ? { backgroundColor: '#6c757d', color: '#fff' } : { backgroundColor: '#003380', color: '#fff' }}>
            {status}
          </Badge>
        </div>

        {/* Content Type and Type - Same Line */}
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <span className="text-muted">{contentTypeValue || 'N/A'}</span>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Type:</span>
            <span className="text-dark fw-medium small">{partnerType}</span>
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
        <div className="mb-3 d-flex align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Max Revisions:</span>
            <span className="text-dark fw-bold fs-16">{maxRevisions}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Audience:</span>
            <span className="text-dark fw-bold fs-16">{formatAudience(audienceSize)}</span>
          </div>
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
          {onView && (
            <Button
              variant="outline-dark"
              className="border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 flex-grow-1"
              onClick={() => onView(slot)}
            >
              <IconifyIcon icon="bx:show" className="align-middle" /> View Details
            </Button>
          )}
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
