"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Image from "next/image";
import Link from "next/link";
import {
  Button,
  Card,
  CardBody,
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "react-bootstrap";
import { formatCurrency, formatUrl } from "@/types/utils";
import { CreativeModel } from "@/types/creative.model";

const CreativeCard = ({
  creative,
  onDelete,
}: {
  creative: CreativeModel;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}) => {
  const {
    id,
    title,
    thumbnail,
    type,
    format,
    durationInSeconds,
    fileSizeMB,
    price,
    discount,
    status,
  } = creative;

  return (
    <Card className="position-relative h-100 w-100 d-flex flex-column">
      <Image
        src={
          thumbnail
            ? formatUrl(thumbnail)
            : `https://picsum.photos/seed/creative-${id}/500/300`
        }
        alt={title}
        className="img-fluid"
        width={500}
        height={300}
        style={{ width: "100%", height: 180, objectFit: "cover" }}
      />

      <CardBody
        className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1"
        style={{ minHeight: 160 }}
      >
        <div className="d-flex justify-content-between align-items-start gap-2">
          <Link
            href={`/creatives/${id}`}
            className="text-dark fw-medium fs-16 text-truncate"
            title={title}
          >
            {title}
          </Link>
        </div>

        <div className="d-flex align-items-center gap-2 mt-1 flex-wrap">
          <span className="badge bg-info-subtle text-info">{type}</span>
          <span className="badge bg-secondary-subtle text-secondary">
            {format}
          </span>
          {typeof durationInSeconds !== "undefined" && (
            <span className="text-muted small">{durationInSeconds}s</span>
          )}
          {typeof fileSizeMB !== "undefined" && fileSizeMB !== null && (
            <span className="text-muted small">{fileSizeMB}MB</span>
          )}
        </div>

        {/* PRICE */}
        <h4 className="fw-semibold text-dark mt-2 d-flex align-items-center gap-2">
          {discount && discount > 0
            ? (formatCurrency(Number(price) - Number(discount)) ?? 0)
            : (formatCurrency(price) ?? 0)}
          {discount && discount > 0 && (
            <span className="text-danger fs-14 text-decoration-line-through">{formatCurrency(price)}</span>
          )}
        </h4>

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
              <Link href={`/creatives/update/${id}`} className="dropdown-item">
                Update
              </Link>
              <Link href={`/creatives/${id}`} className="dropdown-item">
                Overview
              </Link>
              <button
                onClick={() => onDelete && onDelete(id)}
                className="dropdown-item text-danger"
              >
                Delete
              </button>
            </DropdownMenu>
          </Dropdown>
          <div className="position-relative flex-grow-1 w-100">
            <Link
              href={`/creative-orders?creativeId=${id}&creativeName=${encodeURIComponent(title)}`}
              className="btn d-flex align-items-center justify-content-center gap-1 w-100"
              style={{
                backgroundColor: "#003380",
                borderColor: "#003380",
                color: "#ffffff",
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
              <IconifyIcon icon="bx:shopping-bag" className="align-middle" />{" "}
              View Orders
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
              {((creative as any)?.totalOrders ??
                (creative as any)?.ordersCount ??
                0) > 99
                ? "99+"
                : ((creative as any)?.totalOrders ??
                  (creative as any)?.ordersCount ??
                  0)}
            </span>
          </div>
        </div>

        <span className="position-absolute top-0 end-0 p-3">
          {status && (
            <span
              className="badge text-light text-uppercase"
              style={{ backgroundColor: "#003380" }}
            >
              {status}
            </span>
          )}
        </span>
      </CardBody>
    </Card>
  );
};

export default CreativeCard;
