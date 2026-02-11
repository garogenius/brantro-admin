"use client";

import React from "react";
import {
  Card,
  Badge,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Category } from "@/types/category.model";

interface CategoryCardProps {
  category: Category;
  onEdit: () => void;
  onDelete: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onEdit,
  onDelete,
}) => {
  const typeVariant =
    category.type === "TEMPLATE"
      ? "primary"
      : category.type === "LOCATION"
        ? "success"
        : category.type === "SERVICE"
          ? "warning"
          : category.type === "CREATIVE"
            ? "dark"
            : "info";

  const statusVariant =
    category.status === "ACTIVE"
      ? "success"
      : category.status === "INACTIVE"
        ? "secondary"
        : "warning";

  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h5 className="mb-1 text-dark fw-semibold">{category.name}</h5>
            <div className="d-flex flex-wrap gap-1">
              <Badge bg={typeVariant} pill>
                {category.type}
              </Badge>
              {category.status && (
                <Badge bg={statusVariant} pill>
                  {category.status}
                </Badge>
              )}
            </div>
          </div>

          <Dropdown align="end">
            <DropdownToggle
              variant="light"
              className="btn-icon rounded-sm border-0 p-1 text-center d-flex align-items-center justify-content-center"
            >
              <IconifyIcon icon="solar:menu-dots-bold" className="pl-5" width={20} height={20} />
            </DropdownToggle>

            <DropdownMenu>
              <DropdownItem onClick={onEdit}>
                <IconifyIcon icon="solar:pen-2-broken" className="me-2" />
                Update
              </DropdownItem>
              <DropdownItem onClick={onDelete} className="text-danger">
                <IconifyIcon
                  icon="solar:trash-bin-minimalistic-2-broken"
                  className="me-2"
                />
                Delete
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>

        {category.description && (
          <p className="text-muted mb-3 small">{category.description}</p>
        )}

        <div className="d-flex justify-content-between align-items-center mt-auto pt-2 border-top">
          <small className="text-muted">
            ID: <span className="fw-medium">#{category.id * 100}</span>
          </small>
          {category.createdAt && (
            <small className="text-muted">
              Created: {new Date(category.createdAt).toLocaleDateString()}
            </small>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default CategoryCard;
