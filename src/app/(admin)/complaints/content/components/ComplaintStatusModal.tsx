"use client";

import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

interface Props {
  show: boolean;
  onClose: () => void;
  onSubmit: (payload: { status: string; statusReason?: string }) => Promise<void> | void;
  loading?: boolean;
}

const STATUS_OPTIONS = [
  { value: "APPROVED", label: "Approved" },
  { value: "INPROGRESS", label: "In Progress" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "DECLINED", label: "Declined" },
];

const ComplaintStatusModal = ({ show, onClose, onSubmit, loading }: Props) => {
  const [status, setStatus] = useState<string>("APPROVED");
  const [reason, setReason] = useState<string>("");

  useEffect(() => {
    if (show) {
      setStatus("APPROVED");
      setReason("");
    }
  }, [show]);

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Change Complaint Status</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUS_OPTIONS.map((op) => (
                <option key={op.value} value={op.value}>
                  {op.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group>
            <Form.Label>Reason (optional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Add a status note..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onClose} disabled={!!loading}>
          Cancel
        </Button>
        <Button
          variant="primary"
          disabled={!!loading}
          onClick={async () => {
            await onSubmit({ status, statusReason: reason || undefined });
            onClose();
          }}
        >
          {loading ? "Please wait..." : "Update Status"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ComplaintStatusModal;
