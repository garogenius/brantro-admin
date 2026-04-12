"use client";

import React from "react";
import { Modal, Button, Badge } from "react-bootstrap";
import { CampaignProofModel } from "@/types/campaign-proof.model";
import { isImageUrl } from "@/types/utils";

interface ProofPreviewModalProps {
  show: boolean;
  proof: CampaignProofModel | null;
  onHide: () => void;
  onApprove?: (id: number) => void;
  onReject?: (id: number) => void;
}

const ProofPreviewModal: React.FC<ProofPreviewModalProps> = ({
  show,
  proof,
  onHide,
  onApprove,
  onReject,
}) => {
  if (!proof) return null;

  const getStatusBadge = () => {
    switch (proof.status) {
      case 'PENDING':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
      case 'APPROVED':
        return <Badge bg="success">Approved</Badge>;
      case 'REJECTED':
        return <Badge bg="danger">Rejected</Badge>;
      default:
        return <Badge bg="secondary">{proof.status}</Badge>;
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="fs-5">Proof Preview</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="mb-3">
          <strong>Booking ID:</strong> {proof.bookingId}
        </div>
        <div className="mb-3">
          <strong>Type:</strong> {proof.proofType}
        </div>
        <div className="mb-3">
          <strong>Status:</strong> {getStatusBadge()}
        </div>
        <div className="mb-3">
          <strong>Submitted:</strong> {proof.createdAt ? new Date(proof.createdAt).toLocaleString() : '-'}
        </div>

        <div className="mb-3">
          <strong>Proof:</strong>
          <div className="mt-2">
            {isImageUrl(proof.proofUrl) ? (
              <img
                src={proof.proofUrl}
                alt="Proof"
                className="img-fluid rounded"
                style={{ maxHeight: 400 }}
              />
            ) : (
              <a
                href={proof.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary"
              >
                View Proof
              </a>
            )}
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer className="justify-content-between">
        <Button variant="light" onClick={onHide}>
          Close
        </Button>
        {proof.status === 'PENDING' && (
          <div className="d-flex gap-2">
            {onReject && (
              <Button variant="danger" onClick={() => { onReject(proof.id); onHide(); }}>
                Reject
              </Button>
            )}
            {onApprove && (
              <Button variant="success" onClick={() => { onApprove(proof.id); onHide(); }}>
                Approve
              </Button>
            )}
          </div>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default ProofPreviewModal;
