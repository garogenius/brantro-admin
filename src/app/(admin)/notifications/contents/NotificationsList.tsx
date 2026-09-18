"use client";

import React, { useEffect, useState } from "react";
import { Row, Col, Card, CardHeader, CardTitle, CardBody, Button, Badge, Table } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Pagination from "@/components/Pagination";
import useNotifications from "@/hooks/useNotifications";
import Spinner from "@/components/Spinner";
import EmptyState from "@/components/EmptyState";
import CreateNotificationModal from "./components/CreateNotificationModal";
import { useAuthStore } from "@/store/auth.store";

const NotificationsList = () => {
  const {
    notifications,
    fetching,
    loading,
    currentPage,
    totalPages,
    setCurrentPage,
    getNotifications,
    updateNotificationStatus,
    clearAllNotifications,
    createNotification,
  } = useNotifications();

  const user = useAuthStore((s) => s.user);
  const isAdmin = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    getNotifications();
  }, [getNotifications]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page - 1);
    getNotifications();
  };

  const isEmpty = !fetching && notifications.length === 0;

  return (
    <>
      <Card className="border-0 shadow-sm mb-3">
        <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <CardTitle as="h4" className="mb-0">
            Notifications {fetching && <Spinner size="sm" className="ms-2" />}
          </CardTitle>
          <div className="d-flex flex-wrap gap-2 align-items-center">
            {notifications.length > 0 && (
              <Button 
                variant="light" 
                className="d-flex align-items-center gap-2"
                onClick={clearAllNotifications}
                disabled={loading}
              >
                <IconifyIcon icon="solar:trash-bin-trash-bold-duotone" className="text-danger" />
                Clear All
              </Button>
            )}
            {isAdmin && (
              <Button 
                style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                className="d-flex align-items-center gap-2"
                onClick={() => setShowCreate(true)}
              >
                <IconifyIcon icon="bx:plus" />
                Post Notification
              </Button>
            )}
          </div>
        </CardHeader>
        <CardBody className="p-0">
          {isEmpty && (
            <div className="py-5">
              <EmptyState title="No Notifications" message="You don't have any notifications at this time." />
            </div>
          )}

          {!isEmpty && (
            <div className="table-responsive">
              <Table className="align-middle mb-0 table-hover table-centered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th style={{ width: 40 }}></th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                    {isAdmin && <th>To</th>}
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {notifications.map((n) => {
                    const isUnread = n.status !== "READ";
                    return (
                      <tr key={n.id} className={isUnread ? 'bg-light-subtle' : ''}>
                        <td>
                          <IconifyIcon 
                            icon="solar:bell-bing-bold-duotone" 
                            className={`fs-20 ${isUnread ? 'text-primary' : 'text-muted'}`} 
                          />
                        </td>
                        <td className="fw-medium">{n.subject}</td>
                        <td className="text-wrap" style={{ maxWidth: 300 }}>
                          <span className="text-muted small">{n.body}</span>
                        </td>
                        <td>
                          {isUnread ? (
                            <Badge bg="primary">UNREAD</Badge>
                          ) : (
                            <Badge bg="secondary">READ</Badge>
                          )}
                        </td>
                        <td className="text-muted small">
                          {new Date(n.createdAt).toLocaleString()}
                        </td>
                        {isAdmin && (
                          <td className="text-muted small">{n.to}</td>
                        )}
                        <td>
                          {isUnread && (
                            <Button 
                              variant="outline-primary" 
                              size="sm"
                              onClick={() => updateNotificationStatus(n.id, "READ")}
                              disabled={loading}
                            >
                              Mark as Read
                            </Button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          )}
        </CardBody>
        {!isEmpty && totalPages > 1 && (
          <div className="card-footer border-top">
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </Card>

      <CreateNotificationModal
        show={showCreate}
        onHide={() => setShowCreate(false)}
        onSubmit={(values) => {
          createNotification(values, () => setShowCreate(false));
        }}
        loading={loading}
      />
    </>
  );
};

export default NotificationsList;
