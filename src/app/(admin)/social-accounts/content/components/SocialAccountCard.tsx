"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardBody, Badge, Button } from "react-bootstrap";
import { SocialAccount } from "@/types/social-account.model";
import Image from "next/image";

interface SocialAccountCardProps {
  socialAccount: SocialAccount;
  onEdit?: (account: SocialAccount) => void;
  onDelete?: (id: number) => void;
}

const SocialAccountCard = ({
  socialAccount,
  onEdit,
  onDelete,
}: SocialAccountCardProps) => {
  const { id, platform, handle, profileUrl, followers, isPrimary, isActive, user } = socialAccount;

  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return 'bxl:instagram';
    if (platformLower.includes('facebook')) return 'bxl:facebook';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return 'bxl:twitter';
    if (platformLower.includes('tiktok')) return 'bxl:tiktok';
    if (platformLower.includes('youtube')) return 'bxl:youtube';
    if (platformLower.includes('linkedin')) return 'bxl:linkedin';
    return 'bx:link';
  };

  const getPlatformColor = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return '#E4405F';
    if (platformLower.includes('facebook')) return '#1877F2';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return '#1DA1F2';
    if (platformLower.includes('tiktok')) return '#000000';
    if (platformLower.includes('youtube')) return '#FF0000';
    if (platformLower.includes('linkedin')) return '#0A66C2';
    return '#6c757d';
  };

  const formatFollowers = (count: number): string => {
    if (count >= 1000000) {
      const millions = count / 1000000;
      return millions % 1 === 0 ? `${millions.toFixed(0)}M` : `${millions.toFixed(1)}M`;
    } else if (count >= 1000) {
      const thousands = count / 1000;
      return thousands % 1 === 0 ? `${thousands.toFixed(0)}k` : `${thousands.toFixed(1)}k`;
    }
    return count.toString();
  };

  const platformIcon = getPlatformIcon(platform);
  const platformColor = getPlatformColor(platform);

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking on action buttons
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('.btn') || target.closest('a[href]')) {
      return;
    }
    if (profileUrl) {
      window.open(profileUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <Card 
      className={`position-relative h-100 w-100 d-flex flex-column ${!isActive ? 'opacity-75' : ''} ${profileUrl ? 'cursor-pointer' : ''}`}
      onClick={handleCardClick}
      style={profileUrl ? { cursor: 'pointer' } : {}}
    >
      <CardBody className="bg-light-subtle d-flex flex-column flex-grow-1">
        {/* User Info Section */}
        <div className="d-flex align-items-center gap-3 mb-3">
          {user?.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt={user.name || "User"}
              width={48}
              height={48}
              className="rounded-circle"
            />
          ) : (
            <div
              className="rounded-circle d-flex align-items-center justify-content-center bg-light"
              style={{ width: 48, height: 48 }}
            >
              <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-20" />
            </div>
          )}
          <div className="flex-grow-1">
            {user?.name && (
              <h6 className="text-dark fw-semibold mb-0">{user.name}</h6>
            )}
            {user?.emailAddress && (
              <div className="text-muted small mt-1">{user.emailAddress}</div>
            )}
          </div>
          {isPrimary && (
            <Badge className="text-light" style={{ backgroundColor: '#003380' }}>
              Primary
            </Badge>
          )}
        </div>

        {/* Platform Section with Followers */}
        <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
          <div className="d-flex align-items-center gap-2">
            <IconifyIcon
              icon={platformIcon}
              className="fs-36"
              style={{ color: platformColor }}
            />
            <div>
              <div className="text-dark fw-semibold fs-18">{platform}</div>
              <div className="text-muted small">{handle}</div>
            </div>
          </div>
          <div className="text-end">
            <span
              className="fw-bold d-block"
              style={{
                fontSize: "1.75rem",
                color: "#ff6c2f",
                lineHeight: "1.2",
              }}
            >
              {formatFollowers(followers)}
            </span>
            <span className="text-muted small">Followers</span>
          </div>
        </div>

        {/* Status Badge and Profile Link */}
        <div className="d-flex align-items-center justify-content-between mb-3">
          {!isActive && (
            <Badge bg="secondary" className="text-light">
              Inactive
            </Badge>
          )}
          {profileUrl && (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-decoration-none d-inline-flex align-items-center gap-1 fw-medium ms-auto"
              onClick={(e) => e.stopPropagation()}
            >
              View Profile <IconifyIcon icon="bx:link-external" className="fs-16" />
            </a>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-auto d-flex gap-2" onClick={(e) => e.stopPropagation()}>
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
              onClick={() => onEdit(socialAccount)}
            >
              <IconifyIcon icon="bx:edit" className="align-middle" /> Update
            </Button>
          )}
          {onDelete && (
            <Button
              variant="outline-danger"
              className="border border-danger-subtle d-flex align-items-center justify-content-center gap-1 flex-grow-1"
              onClick={() => onDelete(id)}
            >
              <IconifyIcon icon="bx:trash" className="align-middle" /> Delete
            </Button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default SocialAccountCard;
