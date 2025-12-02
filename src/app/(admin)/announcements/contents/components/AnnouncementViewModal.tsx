"use client";

import React from "react";
import { Modal, Button, Row, Col, Badge } from "react-bootstrap";
import { Announcement } from "@/types/announcement.model";

const AnnouncementViewModal = ({ show, onHide, announcement }: { show: boolean; onHide: () => void; announcement?: Announcement }) => {
  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="d-flex align-items-center gap-2">
          <span className="fs-5">{announcement ? announcement.title : "Announcement Details"}</span>
          {announcement?.category && (
            <Badge bg="secondary" className="text-uppercase">{announcement.category}</Badge>
          )}
          {announcement && (announcement as any).audience && (
            <Badge bg="info" className="text-uppercase">{(announcement as any).audience}</Badge>
          )}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!announcement ? (
          <div className="py-4 text-center text-muted">Loading...</div>
        ) : (
          <div className="d-flex flex-column gap-4">
            <Row className="g-3">
              <Col md={6}>
                <div className="text-muted small">Created</div>
                <div className="fw-semibold">{announcement.createdAt ? new Date(announcement.createdAt).toLocaleString() : '-'}</div>
              </Col>
              <Col md={6}>
                <div className="text-muted small">Status</div>
                <div>
                  <span className={`badge bg-${(announcement as any).status === 'ACTIVE' ? 'success' : 'secondary'}-subtle text-${(announcement as any).status === 'ACTIVE' ? 'success' : 'secondary'}`}>
                    {(announcement as any).status || '—'}
                  </span>
                </div>
              </Col>
            </Row>

            <div>
              <div className="text-muted small mb-1">Description</div>
              <div className="border rounded p-3 bg-light-subtle" style={{ whiteSpace: 'pre-wrap' }}>{announcement.description}</div>
            </div>

            {(announcement.actionURL || announcement.actionText) && (
              <div className="d-flex flex-wrap gap-2">
                <a href={announcement.actionURL} target="_blank" rel="noreferrer" className="btn btn-outline-dark border-secondary-subtle d-flex align-items-center gap-1">
                  {announcement.actionText || announcement.actionURL}
                </a>
              </div>
            )}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer className="justify-content-end">
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AnnouncementViewModal;
