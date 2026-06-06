"use client";

import React from "react";
import { Card, CardBody, Badge, Dropdown, DropdownMenu, DropdownToggle, Button } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Announcement } from "@/types/announcement.model";

const AnnouncementCard = ({ announcement, isAdmin, onEdit, onDelete, onView }: { announcement: Announcement; isAdmin?: boolean; onEdit: () => void; onDelete: () => void; onView?: () => void; }) => {
  const created = announcement.createdAt ? new Date(announcement.createdAt).toLocaleString() : "";
  return (
    <Card className="position-relative h-100">
      <CardBody className="bg-light-subtle rounded-bottom h-100 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h5 className="mb-1 text-primary">{announcement.title}</h5>
            <div className="text-muted small">Audience: <Badge bg="info">{(announcement as any).audience}</Badge> {announcement.category ? `• ${announcement.category}` : ""}</div>
          </div>
          <Dropdown>
            <DropdownToggle as={"a"} className="btn btn-soft-primary border content-none">
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>
            <DropdownMenu>
              {onView && <button className="dropdown-item" onClick={onView}>View</button>}
              {isAdmin && <button className="dropdown-item" onClick={onEdit}>Update</button>}
              {isAdmin && <button className="dropdown-item text-danger" onClick={onDelete}>Delete</button>}
            </DropdownMenu>
          </Dropdown>
        </div>
        <p className="mb-2 flex-grow-1" style={{ minHeight: 48 }}>{announcement.description}</p>
        <div className="text-muted small mb-2">{created}</div>
        {(announcement.actionURL || announcement.actionText) && (
          <a href={announcement.actionURL} target="_blank" rel="noreferrer" className="btn btn-outline-dark border-secondary-subtle w-100 d-flex align-items-center gap-1">
            <IconifyIcon icon="bx:link-external" /> {announcement.actionText || announcement.actionURL}
          </a>
        )}
        {onView && (
          <Button variant="primary" className="mt-2" onClick={onView}>View</Button>
        )}
      </CardBody>
    </Card>
  );
};

export default AnnouncementCard;
