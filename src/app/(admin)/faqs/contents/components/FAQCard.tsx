"use client";

import React from "react";
import { Card, CardBody, Button, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Faq } from "@/types/faq.model";

const FAQCard = ({ faq, isAdmin, onEdit, onDelete, onView }: { faq: Faq; isAdmin?: boolean; onEdit: () => void; onDelete: () => void; onView: () => void }) => {
  return (
    <Card className="position-relative h-100">
      <CardBody className="bg-light-subtle rounded-bottom h-100 d-flex flex-column">
        <h5 className="mb-2 text-primary">{faq.title}</h5>
        <p className="text-muted mb-3 flex-grow-1" style={{ minHeight: 48 }}>{faq.description}</p>

        <div className="mt-2 d-flex gap-2">
          <Dropdown>
            <DropdownToggle as={"a"} className="btn btn-soft-primary border content-none">
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>

            <DropdownMenu>
              {isAdmin && <button className="dropdown-item" onClick={onEdit}>Update</button>}
              <button className="dropdown-item" onClick={onView}>Overview</button>
              {isAdmin && <button className="dropdown-item text-danger" onClick={onDelete}>Delete</button>}
            </DropdownMenu>
          </Dropdown>

          <button className="btn btn-outline-dark border-secondary-subtle w-100 d-flex align-items-center gap-1" onClick={onView}>
            <IconifyIcon icon="bx:show" /> View
          </button>
        </div>
      </CardBody>
    </Card>
  );
};

export default FAQCard;
