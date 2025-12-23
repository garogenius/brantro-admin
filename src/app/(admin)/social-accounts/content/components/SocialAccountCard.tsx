"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardBody, Badge, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import { SocialAccount } from "@/types/social-account.model";

interface SocialAccountCardProps {
  socialAccount: SocialAccount;
  onView?: (id: number) => void;
}

const SocialAccountCard = ({
  socialAccount,
  onView,
}: SocialAccountCardProps) => {
  const { id, platform, handle, profileUrl, followers, isPrimary, isActive } = socialAccount;

  const formatFollowers = (count: number): string => {
    return new Intl.NumberFormat("en-US").format(count);
  };

  return (
    <Card className={`position-relative h-100 w-100 d-flex flex-column ${!isActive ? 'opacity-75' : ''}`}>
      <div className="bg-light rounded-top overflow-hidden" style={{ height: 140 }}>
        <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
          <IconifyIcon icon="solar:share-circle-bold-duotone" className="fs-1" />
        </div>
      </div>

      <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1" style={{ minHeight: 200 }}>
        {/* Platform name */}
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h5 className="text-dark fw-medium fs-16 mb-0">{platform}</h5>
        </div>

        {/* Handle */}
        <div className="text-muted small mb-2">{handle}</div>

        {/* Profile URL */}
        {profileUrl && (
          <div className="mb-2">
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary small text-decoration-none"
            >
              View Profile <IconifyIcon icon="bx:link-external" className="ms-1" />
            </a>
          </div>
        )}

        {/* Followers count */}
        <div className="mb-3">
          <div className="d-flex align-items-center gap-2">
            <IconifyIcon icon="solar:users-group-two-rounded-bold-duotone" className="text-primary" />
            <span className="fw-semibold text-dark">{formatFollowers(followers)}</span>
            <span className="text-muted small">followers</span>
          </div>
        </div>

        {/* Status badges */}
        <div className="d-flex flex-wrap gap-1 mb-3">
          {isPrimary && (
            <Badge bg="primary" className="text-light">
              Primary
            </Badge>
          )}
          {!isActive && (
            <Badge bg="secondary" className="text-light">
              Inactive
            </Badge>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-auto d-flex gap-2">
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
              {onView && (
                <button onClick={() => onView(id)} className="dropdown-item">
                  View Details
                </button>
              )}
            </DropdownMenu>
          </Dropdown>
          {onView && (
            <button
              onClick={() => onView(id)}
              className="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 w-100"
            >
              <IconifyIcon icon="bx:show" className="align-middle" /> View
            </button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default SocialAccountCard;

