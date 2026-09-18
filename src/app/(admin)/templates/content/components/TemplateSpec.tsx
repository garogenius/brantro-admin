import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Template } from "@/types/template.model";
import Link from "next/link";
import React from "react";
import { Card, CardBody, CardHeader, CardTitle, Col } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import { formatCurrency } from "@/types/utils";

const TemplateSpec = ({ template }: { template: Template }) => {
  const hasData = Boolean(
    template?.category?.name ||
    template?.type ||
    (typeof template?.price !== 'undefined' && template?.price !== null) ||
    (typeof template?.discount !== 'undefined' && template?.discount !== null) ||
    (template?.tags && template?.tags.length > 0) ||
    typeof template?.downloads !== 'undefined' ||
    typeof template?.totalLikes !== 'undefined' ||
    typeof template?.createdById !== 'undefined' ||
    template?.createdAt ||
    template?.updatedAt ||
    template?.status
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle as="h4">Template Specifications</CardTitle>
      </CardHeader>

      <CardBody>
        {!hasData && (
          <EmptyState title="Template Specifications" message="No specifications found for this template." />
        )}
        {hasData && (
          <ul className="d-flex flex-column gap-2 list-unstyled fs-14 text-muted mb-0">
            {/* CATEGORY */}
            <li>
              <span className="fw-medium text-dark">Category</span>
              <span className="mx-2">:</span>
              {template.category?.name ?? "N/A"}
            </li>

            {/* TYPE (PSD, AI, PDF, etc) */}
            <li>
              <span className="fw-medium text-dark">Design Type</span>
              <span className="mx-2">:</span>
              {template.type}
            </li>

            {/* PRICE */}
            <li>
              <span className="fw-medium text-dark">Price</span>
              <span className="mx-2">:</span>
              {formatCurrency(template.price)}
            </li>

            {/* DISCOUNT */}
            <li>
              <span className="fw-medium text-dark">Discount</span>
              <span className="mx-2">:</span>
              {template.discount ? `${template.discount}%` : "0%"}
            </li>

            {/* TAGS */}
            <li>
              <span className="fw-medium text-dark">Tags</span>
              <span className="mx-2">:</span>
              {template.tags && template.tags.length > 0
                ? (Array.isArray(template.tags) ? template.tags : String(template.tags).split(","))
                  .map((t: string) => t.trim())
                  .join(", ")
                : "N/A"}
            </li>

            {/* DOWNLOADS */}
            <li>
              <span className="fw-medium text-dark">Downloads</span>
              <span className="mx-2">:</span>
              {template.downloads}
            </li>

            {/* LIKES */}
            <li>
              <span className="fw-medium text-dark">Likes</span>
              <span className="mx-2">:</span>
              {template.totalLikes ?? 0}
            </li>

            {/* CREATED BY */}
            <li>
              <span className="fw-medium text-dark">Created By</span>
              <span className="mx-2">:</span>
              {template.createdById}
            </li>

            {/* CREATED DATE */}
            <li>
              <span className="fw-medium text-dark">Created At</span>
              <span className="mx-2">:</span>
              {new Date(template.createdAt).toLocaleString()}
            </li>

            {/* STATUS */}
            <li>
              <span className="fw-medium text-dark">Status</span>
              <span className="mx-2">:</span>
              {template.status}
            </li>

          </ul>
        )}

        <div className="mt-3">
          <Link
            href="#"
            className="link-primary text-decoration-underline link-offset-2"
          >
            View All Details{" "}
            <IconifyIcon
              icon="bx:arrow-to-right"
              className="align-middle fs-16"
            />
          </Link>
        </div>
      </CardBody>
    </Card>
  );
};

export default TemplateSpec;
