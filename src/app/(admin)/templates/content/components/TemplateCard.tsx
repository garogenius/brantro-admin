"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { currency } from "@/context/constants";
import useToggle from "@/hooks/useToggle";
import { Template } from "@/types/template.model";
import { formatCurrency, formatUrl } from "@/types/utils";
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

interface TemplateCardProps {
  template: Template;
  onDelete?: (id: number) => void;
}

const TemplateCard = ({ template, onDelete }: TemplateCardProps) => {
  const { isTrue, toggle } = useToggle();
  const { id, title, thumbnail, price, discount, ratingCount = 0, averageRating, totalLikes } = template as any;

  return (
    <Card className="position-relative">
      <div style={{ height: '220px', width: '100%', overflow: 'hidden' }}>
        <Image
          src={formatUrl(thumbnail)}
          alt={title}
          width={500}
          height={220}
          className="w-100 h-100"
          style={{ objectFit: 'cover' }}
        />
      </div>

      <CardBody className="bg-light-subtle rounded-bottom">
        <Link href={`/templates/${id}`} className="text-dark fw-medium fs-16">
          {title}
        </Link>

        {/* RATING */}
        <div className="d-flex align-items-center gap-2 mt-1">
          {Array.from({ length: 5 }).map((_, i) => {
            const rating = Number(averageRating ?? 0);
            const filled = i < Math.round(rating);
            return (
              <IconifyIcon
                key={i}
                icon={filled ? 'solar:star-bold' : 'solar:star-linear'}
                className={filled ? 'text-warning' : 'text-muted'}
              />
            );
          })}
          <span className="small text-muted">{Number(averageRating ?? 0).toFixed(1)}</span>
          <span className="ms-2 d-inline-flex align-items-center gap-1 small">
            <IconifyIcon icon="solar:heart-bold" className="text-danger" />
            {totalLikes ?? 0}
          </span>
        </div>

        {/* PRICE */}
        <h4 className="fw-semibold text-dark mt-2 d-flex align-items-center gap-2">
          {formatCurrency(price) ?? 0}
          {discount && discount > 0 && (
            <span className="text-danger fs-14">
              -{formatCurrency(discount)}%
            </span>
          )}
        </h4>

        <div className="mt-3 d-flex gap-2">
          <Dropdown>
            <DropdownToggle
              as={"a"}
              className="btn btn-soft-primary border content-none"
            >
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>

            <DropdownMenu>
              <Link href={`/templates/update/${id}`} className="dropdown-item">
                Update
              </Link>
              <Link href={`/templates/${id}`} className="dropdown-item">
                Overview
              </Link>
              <button
                onClick={() => onDelete && onDelete(template.id)}
                className="dropdown-item text-danger"
              >
                Delete
              </button>
            </DropdownMenu>
          </Dropdown>

          <div className="position-relative flex-grow-1 w-100">
            <Link
              href={`/template-orders?templateId=${id}`}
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
              <IconifyIcon icon="bx:shopping-bag" /> View Orders
            </Link>
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
              style={{ fontSize: '10px', padding: '4px 6px', backgroundColor: '#ff6c2f', color: '#fff' }}
            >
              {((template as any)?.totalOrders ?? (template as any)?.ordersCount ?? 0) > 99 ? '99+' : ((template as any)?.totalOrders ?? (template as any)?.ordersCount ?? 0)}
            </span>
          </div>
        </div>
      </CardBody>

      {/* LIKE BUTTON */}
      <span className="position-absolute top-0 end-0 p-3">
        <Button
          type="button"
          onClick={toggle}
          className="btn btn-soft-danger avatar-sm d-flex align-items-center justify-content-center fs-20 rounded-circle"
        >
          {isTrue ? (
            <IconifyIcon icon="solar:heart-angle-bold-duotone" />
          ) : (
            <IconifyIcon icon="solar:heart-broken" />
          )}
        </Button>
      </span>
    </Card>
  );
};

export default TemplateCard;
