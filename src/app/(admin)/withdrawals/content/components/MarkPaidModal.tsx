"use client";

import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import useWithdrawals from "@/hooks/useWithdrawals";
import { WithdrawalRequestModel } from "@/types/wallet.model";

interface MarkPaidModalProps {
  show: boolean;
  onHide: () => void;
  request: WithdrawalRequestModel | null;
  onSuccess: () => void;
}

const MarkPaidModal = ({ show, onHide, request, onSuccess }: MarkPaidModalProps) => {
  const { markAsPaid, loading } = useWithdrawals();
  const [paymentReference, setPaymentReference] = useState("");

  useEffect(() => {
    if (show) {
      setPaymentReference("");
    }
  }, [show]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!request || !paymentReference) return;

    try {
      await markAsPaid(request.id, paymentReference);
      onSuccess();
      onHide();
    } catch (err) {
      // Error handled by hook
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Mark as Paid</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Payment Reference</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. BANKTRX123"
              value={paymentReference}
              onChange={(e) => setPaymentReference(e.target.value)}
              required
            />
            <Form.Text className="text-muted">
              Enter the bank transaction reference to confirm payment.
            </Form.Text>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading || !paymentReference} style={{ backgroundColor: '#003380', borderColor: '#003380' }}>
            {loading ? "Processing..." : "Confirm Payment"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default MarkPaidModal;
