"use client";

import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Spinner from "@/components/Spinner";

interface RejectPlacementModalProps {
  show: boolean;
  placementId: number | null;
  onHide: () => void;
  onConfirm: (reason: string) => Promise<void>;
  loading?: boolean;
}

const RejectPlacementModal: React.FC<RejectPlacementModalProps> = ({
  show,
  placementId,
  onHide,
  onConfirm,
  loading = false,
}) => {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!reason.trim()) {
      setError("Please provide a reason for rejection");
      return;
    }

    try {
      await onConfirm(reason.trim());
      setReason("");
      onHide();
    } catch (err) {
      // Error handling is done in parent component
    }
  };

  const handleClose = () => {
    if (!loading) {
      setReason("");
      setError("");
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5 d-flex align-items-center gap-2">
            <IconifyIcon icon="solar:close-circle-bold-duotone" className="text-danger fs-20" />
            Reject Placement #{placementId}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="mb-3">
            <Form.Label className="fw-semibold">
              Reason for Rejection <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Enter reason for rejection (e.g., Schedule conflict, Budget constraints, etc.)"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setError("");
              }}
              disabled={loading}
              isInvalid={!!error}
            />
            {error && (
              <Form.Control.Feedback type="invalid" className="d-block">
                {error}
              </Form.Control.Feedback>
            )}
            <Form.Text className="text-muted">
              Please provide a clear reason for rejecting this placement.
            </Form.Text>
          </div>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="danger" type="submit" disabled={loading || !reason.trim()}>
            {loading && <Spinner />}
            <IconifyIcon icon="bx:x" className="me-1" />
            Reject Placement
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default RejectPlacementModal;






