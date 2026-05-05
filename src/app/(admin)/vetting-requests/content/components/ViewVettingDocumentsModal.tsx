"use client";

import { Modal, Row, Col, Badge } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import EmptyState from "@/components/EmptyState";
import type { VettingRequestModel } from "@/types/vetting-request.model";

interface ViewVettingDocumentsModalProps {
  show: boolean;
  onHide: () => void;
  request: VettingRequestModel | null;
}

const ViewVettingDocumentsModal = ({ show, onHide, request }: ViewVettingDocumentsModalProps) => {
  const docs = request?.documents || [];
  const hours = Number((request?.vetting as any)?.durationHours ?? 0);
  const days = hours ? Math.round(hours / 24) : 0;

  return (
    <Modal show={show} onHide={onHide} centered dialogClassName="modal-600">
      <Modal.Header closeButton>
        <Modal.Title className="fs-5 d-flex align-items-center gap-2 flex-wrap">
          <span>Uploaded Documents</span>
          {hours ? (
            <Badge style={{ backgroundColor: "#003380", color: "#fff" }}>
              {hours}h{days ? ` • ${days}d` : ""}
            </Badge>
          ) : null}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {docs.length === 0 ? (
          <EmptyState title="Documents" message="No documents uploaded." />
        ) : (
          <Row className="g-2">
            {docs.map((doc, idx) => (
              <Col xs={12} key={idx}>
                <div
                  className="d-flex align-items-center justify-content-between gap-3 p-3 rounded-3 border"
                  style={{
                    backgroundColor: "var(--bs-warning-bg-subtle)",
                    borderColor: "var(--bs-warning-border-subtle)",
                  }}
                >
                  <div className="flex-grow-1">
                    <div className="fw-semibold text-dark">{doc.title || `Document ${idx + 1}`}</div>
                    <div className="text-muted small mt-1">{doc.note || doc.fileUrl || "—"}</div>
                  </div>

                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-light rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: 42, height: 42 }}
                    title="Open document"
                  >
                    <IconifyIcon icon="bx:link-external" className="fs-18" />
                  </a>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default ViewVettingDocumentsModal;


