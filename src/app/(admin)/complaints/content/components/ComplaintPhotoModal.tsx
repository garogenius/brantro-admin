"use client";

import { Modal, Button } from "react-bootstrap";

interface Props {
  show: boolean;
  src?: string | null;
  onClose: () => void;
}

const ComplaintPhotoModal = ({ show, src, onClose }: Props) => {
  return (
    <Modal show={show} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Photo</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {src ? (
          <div className="w-100">
            <img src={src} alt="Complaint photo" className="img-fluid w-100 rounded border" style={{ objectFit: "contain", maxHeight: 600 }} />
          </div>
        ) : (
          <div className="text-muted">No image</div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ComplaintPhotoModal;
