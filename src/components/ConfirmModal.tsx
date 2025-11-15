"use client";

import { Modal, Button } from "react-bootstrap";
import Spinner from "./Spinner";

const ConfirmModal = ({
  show,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  onConfirm,
  onCancel,
  loading = false,
}: {
  show: boolean;
  title?: string;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}) => {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>{message}</p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          No
        </Button>
        <Button variant="primary" onClick={onConfirm} disabled={loading}>
          {loading ? <Spinner /> : "Yes"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmModal;
