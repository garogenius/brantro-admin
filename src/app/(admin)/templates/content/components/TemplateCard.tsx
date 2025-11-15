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
  const { id, title, thumbnail, price, discount, ratingCount = 0 } = template;

  return (
    <Card className="position-relative">
      <Image
        src={formatUrl(thumbnail)}
        alt={title}
        width={500}
        height={300}
        className="img-fluid"
      />

      <CardBody className="bg-light-subtle rounded-bottom">
        <Link href={`/templates/${id}`} className="text-dark fw-medium fs-16">
          {title}
        </Link>

        {/* RATING */}
        <div className="my-1">
          <ul className="d-flex text-warning fs-18 list-unstyled m-0">
            {[1, 2, 3, 4, 5].map((i) => (
              <li key={i}>
                <IconifyIcon
                  icon={i <= ratingCount ? "bxs:star" : "bxs:star-half"}
                />
              </li>
            ))}
          </ul>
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
                Edit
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

          <Link
            href={`/templates/update/${id}`}
            className="btn btn-outline-dark border-secondary-subtle w-100 d-flex align-items-center gap-1"
          >
            <IconifyIcon icon="bx:edit" /> Update
          </Link>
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
