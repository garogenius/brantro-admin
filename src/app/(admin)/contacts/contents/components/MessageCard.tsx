"use client";

import React from "react";
import { Card, CardBody, Badge, Button, Dropdown, DropdownMenu, DropdownToggle } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { ContactMessage } from "@/types/message.model";

const MessageCard = ({ message, onReply, onView, onResolve }: { message: ContactMessage; onReply: () => void; onView: () => void; onResolve?: () => void }) => {
  return (
    <Card className="position-relative h-100">
      <CardBody className="bg-light-subtle rounded-bottom h-100 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h5 className="mb-1 text-primary">{message.subject || "Message"}</h5>
            <div className="text-muted small">From: {message.name} {message.emailAddress ? `• ${message.emailAddress}` : ""}</div>
          </div>
          <Badge style={message.status === 'REPLIED' ? { backgroundColor: '#198754', color: '#fff' } : { backgroundColor: '#003380', color: '#fff' }}>{message.status || 'PENDING'}</Badge>
        </div>
        <p className="mb-2 flex-grow-1" style={{ minHeight: 48 }}>{message.message}</p>
        <div className="text-muted small mb-3">{message.createdAt && new Date(message.createdAt).toLocaleString()}</div>

        <div className="mt-2 d-flex gap-2 flex-wrap">
          <Dropdown>
            <DropdownToggle as={"a"} className="btn btn-soft-primary border content-none">
              <IconifyIcon icon="bx:dots-horizontal-rounded" />
            </DropdownToggle>

            <DropdownMenu>
              <button className="dropdown-item" onClick={onView}>Overview</button>
              <button className="dropdown-item" onClick={onReply}>Reply</button>
              {onResolve && (
                <>
                  <div className="dropdown-divider my-1"></div>
                  <button className="dropdown-item text-success" onClick={onResolve}>Mark as Resolved</button>
                </>
              )}
            </DropdownMenu>
          </Dropdown>

          <button className="btn btn-outline-dark border-secondary-subtle flex-grow-1 d-flex align-items-center justify-content-center gap-1" onClick={onView}>
            <IconifyIcon icon="bx:show" /> View
          </button>
        </div>
      </CardBody>
    </Card>
  );
};

export default MessageCard;
