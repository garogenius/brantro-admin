"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import SimplebarReactClient from "@/components/wrappers/SimplebarReactClient";
import Link from "next/link";
import React, { useEffect } from "react";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Row,
  Badge
} from "react-bootstrap";
import useNotifications from "@/hooks/useNotifications";
import { AppNotification } from "@/types/notification.model";
import Spinner from "@/components/Spinner";

const NotificationItem = ({
  notification,
  onClick,
}: {
  notification: AppNotification;
  onClick: () => void;
}) => {
  const isUnread = notification.status !== "READ";
  
  return (
    <DropdownItem 
      className={`py-3 border-bottom text-wrap ${isUnread ? 'bg-light-subtle' : ''}`}
      onClick={onClick}
    >
      <div className="d-flex">
        <div className="flex-shrink-0">
          <div className="avatar-sm me-2">
            <span className={`avatar-title fs-20 rounded-circle ${isUnread ? 'bg-primary text-white' : 'bg-soft-info text-info'}`}>
              <IconifyIcon icon="solar:bell-bing-bold-duotone" />
            </span>
          </div>
        </div>
        <div className="flex-grow-1">
          <p className="mb-0 fw-semibold d-flex justify-content-between">
            {notification.subject}
            {isUnread && <Badge bg="primary" style={{ width: 8, height: 8, padding: 0 }} className="rounded-circle mt-1">&nbsp;</Badge>}
          </p>
          <p className="mb-0 text-wrap text-muted small">{notification.body}</p>
          <p className="mb-0 text-muted" style={{ fontSize: 10 }}>
            {new Date(notification.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
    </DropdownItem>
  );
};

const Notifications = () => {
  const { 
    notifications, 
    fetching, 
    loading,
    getNotifications, 
    updateNotificationStatus, 
    clearAllNotifications 
  } = useNotifications();

  useEffect(() => {
    getNotifications();
  }, [getNotifications]);

  const unreadCount = notifications.filter(n => n.status !== "READ").length;

  return (
    <Dropdown className="topbar-item">
      <DropdownToggle
        as={"a"}
        type="button"
        className="topbar-button position-relative content-none"
        id="page-header-notifications-dropdown"
        data-bs-toggle="dropdown"
        aria-haspopup="true"
        aria-expanded="false"
      >
        <IconifyIcon
          icon="solar:bell-bing-bold-duotone"
          className="fs-24 align-middle"
        />
        {unreadCount > 0 && (
          <span className="position-absolute topbar-badge fs-10 translate-middle badge bg-danger rounded-pill">
            {unreadCount > 99 ? '99+' : unreadCount}
            <span className="visually-hidden">unread messages</span>
          </span>
        )}
      </DropdownToggle>
      <DropdownMenu
        className="py-0 dropdown-lg dropdown-menu-end"
        aria-labelledby="page-header-notifications-dropdown"
      >
        <div className="p-3 border-top-0 border-start-0 border-end-0 border-dashed border">
          <Row className="align-items-center">
            <div className="col">
              <h6 className="m-0 fs-16 fw-semibold"> Notifications {fetching && <Spinner size="sm" className="ms-2" />}</h6>
            </div>
            <div className="col-auto">
              <button 
                className="btn btn-link p-0 text-dark text-decoration-underline" 
                onClick={(e) => { e.preventDefault(); clearAllNotifications(); }}
                disabled={loading || notifications.length === 0}
              >
                <small>Clear All</small>
              </button>
            </div>
          </Row>
        </div>
        <SimplebarReactClient style={{ maxHeight: 280 }}>
          {notifications.length === 0 && !fetching && (
            <div className="text-center py-4 text-muted">
              <IconifyIcon icon="solar:bell-off-bold-duotone" className="fs-1 mb-2 text-secondary" />
              <p className="mb-0">No new notifications</p>
            </div>
          )}
          {notifications.map((notification) => (
            <NotificationItem 
              key={notification.id} 
              notification={notification} 
              onClick={() => {
                if (notification.status !== "READ") {
                  updateNotificationStatus(notification.id, "READ");
                }
              }}
            />
          ))}
        </SimplebarReactClient>
        <div className="text-center py-3 border-top">
          <Link href="/notifications" className="btn btn-primary btn-sm" style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}>
            View All Notifications <i className="bx bx-right-arrow-alt ms-1" />
          </Link>
        </div>
      </DropdownMenu>
    </Dropdown>
  );
};

export default Notifications;
