"use client";

import React from "react";
import {
  Badge,
  Card,
  CardBody,
  CardFooter,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Row,
  Col,
  Button,
} from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import type { UserModel } from "@/types/user.model";
import { currency } from "@/context/constants";

import { formatUrl } from "@/types/utils";
import { getRandomAvatar, getRandomCover } from "@/utils/avatar";
import { formatPriceRange } from "@/utils/other";

interface UserCardProps {
  user: UserModel;
  onEdit: () => void;
  onDelete: () => void;
  onView?: () => void;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  onEdit,
  onDelete,
  onView,
}) => {
  const statusVariant =
    user.status === "ACTIVE"
      ? "success"
      : user.status === "PENDING"
        ? "warning"
        : "secondary";
  const isBlocked = user.status === "INACTIVE";

  // derive designer/influencer/role-specific pricing details (if present on list payload)
  const additional: any =
    (user as any)?.additionalInfo ||
    (user as any)?.designerInfo ||
    (user as any)?.influencerInfo ||
    (user as any)?.hostInfo ||
    (user as any)?.advertiserInfo ||
    (user as any)?.creativeInfo ||
    (user as any)?.radioStationInfo ||
    (user as any)?.tvStationInfo ||
    (user as any)?.mediaHouseInfo ||
    (user as any)?.artistInfo ||
    (user as any)?.ugcCreatorInfo ||
    (user as any)?.producerInfo ||
    (user as any)?.talentManagerInfo ||
    null;

  const pricingModel: string | null = additional?.pricingModel ?? null;
  const priceNumber: number | null =
    additional?.price != null && !isNaN(Number(additional?.price))
      ? Number(additional?.price)
      : null;
  const displayPriceRange = user.priceRange || additional?.priceRange || null;

  const displayName =
    additional?.businessName ||
    additional?.displayName ||
    additional?.stageName ||
    user.name;

  const fallbackAvatar = getRandomAvatar(user.id || user.name);
  const fallbackCover = getRandomCover(user.id || user.name);

  return (
    <Card className="h-100 shadow-sm border-0 overflow-hidden">
      <CardBody className="p-0">
        <div
          className="position-relative bg-light text-center"
          style={{
            backgroundImage: `url(${(user.coverUrl ? formatUrl(user.coverUrl) : (fallbackCover as any)?.src) || ""})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "100px",
          }}
        >
          <div
            className="position-absolute top-100 start-50 translate-middle border border-light border-3 rounded-circle overflow-hidden shadow-sm"
            style={{ width: 88, height: 88 }}
          >
            {user.avatarUrl ? (
              <Image
                src={formatUrl(user.avatarUrl)}
                alt={displayName}
                width={88}
                height={88}
                className="w-100 h-100 object-fit-cover cursor-pointer"
                onClick={onView}
              />
            ) : (
              <Image
                src={fallbackAvatar}
                alt={displayName}
                width={88}
                height={88}
                className="w-100 h-100 object-fit-cover cursor-pointer"
                onClick={onView}
              />
            )}
          </div>
          <div className="position-absolute top-0 end-0 m-1">
            <Dropdown align="end">
              <DropdownToggle
                as={"a"}
                className="dropdown-toggle arrow-none card-drop"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <IconifyIcon
                  icon="iconamoon:menu-kebab-vertical-circle-duotone"
                  className="fs-20 align-middle text-muted"
                />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                {onView && (
                  <DropdownItem onClick={onView}>View Profile</DropdownItem>
                )}
                <DropdownItem onClick={onEdit}>
                  {isBlocked ? "Activate User" : "Suspend User"}
                </DropdownItem>
                <DropdownItem onClick={onDelete} className="text-danger">
                  Delete
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
        <div className="p-3 mt-4">
          <div className="d-flex flex-wrap justify-content-between mb-3">
            <div>
              <h5 className="mb-1">
                {displayName}
                {user.role !== "MEDIA_HOUSE" && (
                  <span className="text-muted fs-13 ms-1">({user.role})</span>
                )}
              </h5>
              <div className="text-break small">{user.emailAddress}</div>

              <div className="d-flex align-items-center gap-2 mt-1">
                {Array.from({ length: 5 }).map((_, i) => {
                  const rating = Number((user as any)?.averageRating ?? 0);
                  const filled = i < Math.round(rating);
                  return (
                    <IconifyIcon
                      key={i}
                      icon={filled ? "solar:star-bold" : "solar:star-linear"}
                      className={filled ? "text-warning" : "text-muted"}
                    />
                  );
                })}
                <span className="small text-muted">
                  {Number((user as any)?.averageRating ?? 0).toFixed(1)}
                </span>
                <span className="ms-2 d-inline-flex align-items-center gap-1 small">
                  <IconifyIcon
                    icon="solar:heart-bold"
                    className="text-danger"
                  />
                  {(user as any)?.totalLikes ?? 0}
                </span>
              </div>
              {user.role === "DESIGNER" &&
                (pricingModel || priceNumber !== null) && (
                  <div className="mt-1 d-flex align-items-center gap-2 flex-wrap">
                    {pricingModel && (
                      <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-2 py-1 fs-11">
                        {pricingModel}
                      </span>
                    )}
                    {priceNumber !== null && !displayPriceRange && (
                      <span className="fw-bold text-dark fs-13">
                        {currency}
                        {priceNumber.toLocaleString()}
                      </span>
                    )}
                  </div>
                )}
              {displayPriceRange && (
                <div className="mt-2">
                  <div className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill bg-light border border-light-subtle shadow-xs">
                    <IconifyIcon
                      icon="solar:tag-price-bold-duotone"
                      className="fs-16"
                      style={{ color: "#ff6c2f" }}
                    />
                    <span className="fw-bold text-dark fs-12">
                      {currency}
                      {formatPriceRange(displayPriceRange)}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div>
              <p className="mb-0 text-end">
                <span
                  className={`badge bg-${statusVariant} text-${statusVariant} bg-${statusVariant}-subtle fs-12 me-1`}
                >
                  {user.status}
                </span>
                <br />
                {user.isVerified && (
                  <span className="badge bg-success-subtle text-success fs-12 mt-1">
                    Verified
                  </span>
                )}
              </p>

              {user.role === "INFLUENCER" && additional?.audienceSizeRange && (
                <div className="mt-2 text-end small text-muted">
                  Audience: <strong>{additional.audienceSizeRange}</strong>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 border-top">
            {user.address && (
              <p className="d-flex align-items-center gap-2 mb-1 small text-muted">
                <IconifyIcon
                  icon="solar:point-on-map-bold-duotone"
                  className="fs-18"
                  style={{ color: "#003380" }}
                />
                {user.address}
              </p>
            )}
            {user.phoneNumber && (
              <p className="d-flex align-items-center gap-2 mb-1 small text-muted">
                <IconifyIcon
                  icon="solar:outgoing-call-rounded-bold-duotone"
                  className="fs-18"
                  style={{ color: "#003380" }}
                />
                {user.phoneNumber}
              </p>
            )}
            <p className="d-flex align-items-center gap-2 mb-0 small text-muted">
              <IconifyIcon
                icon="solar:calendar-bold-duotone"
                className="fs-18"
                style={{ color: "#003380" }}
              />
              Joined{" "}
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "-"}
            </p>
            {["HOST", "MEDIA_HOUSE"].includes(user.role as string) && (
              <p className="d-flex align-items-center gap-2 mt-1 mb-0 small text-muted">
                <IconifyIcon
                  icon="solar:layers-bold-duotone"
                  className="fs-18"
                  style={{ color: "#003380" }}
                />
                Total Ad Slots:{" "}
                <strong className="ms-1 text-dark">
                  {(user as any)?.totalAdSlots ??
                    (user as any)?.adSlotsCount ??
                    0}
                </strong>
              </p>
            )}
          </div>
        </div>
      </CardBody>
      <CardFooter className="border-top gap-1 hstack">
        <div className="position-relative w-100">
          <Link
            href={`/ads-slots?userId=${user.id}&userName=${encodeURIComponent(displayName)}&type=${encodeURIComponent(user.role || "INFLUENCER")}`}
            className="btn w-100 d-flex align-items-center justify-content-center gap-1"
            style={{
              backgroundColor: "#003380",
              borderColor: "#003380",
              color: "#fff",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#002966";
              e.currentTarget.style.borderColor = "#002966";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#003380";
              e.currentTarget.style.borderColor = "#003380";
            }}
          >
            {" "}
            View Slots
          </Link>
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
            style={{
              fontSize: "10px",
              padding: "4px 6px",
              backgroundColor: "#ff6c2f",
              color: "#fff",
            }}
          >
            {((user as any)?.totalAdSlots ?? (user as any)?.adSlotsCount ?? 0) >
            99
              ? "99+"
              : ((user as any)?.totalAdSlots ??
                (user as any)?.adSlotsCount ??
                0)}
          </span>
        </div>
        <Button
          variant="soft-danger"
          size="sm"
          className="d-inline-flex align-items-center p-1"
          onClick={onDelete}
          aria-label="Delete User"
        >
          <IconifyIcon
            icon="solar:trash-bin-minimalistic-2-broken"
            className="align-middle fs-18"
          />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default UserCard;
