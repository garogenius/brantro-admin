"use client";

import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import useWithdrawals from "@/hooks/useWithdrawals";
import { WithdrawalAccountModel } from "@/types/wallet.model";

interface ReviewAccountModalProps {
  show: boolean;
  onHide: () => void;
  account: WithdrawalAccountModel | null;
  onSuccess: () => void;
}

const ReviewAccountModal = ({ show, onHide, account, onSuccess }: ReviewAccountModalProps) => {
  const { reviewAccount, loading } = useWithdrawals();
  const [status, setStatus] = useState("APPROVED");
  const [remark, setRemark] = useState("");

  useEffect(() => {
    if (show) {
      setStatus("APPROVED");
      setRemark("");
    }
  }, [show]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!account) return;

    try {
      await reviewAccount(account.id, status, remark);
      onSuccess();
      onHide();
    } catch (err) {
      // Error handled by hook
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Review Withdrawal Account</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Review Status</Form.Label>
            <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="APPROVED">Approve</option>
              <option value="REJECTED">Reject</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Remark</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter remark or reason..."
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              required={status === "REJECTED"}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading} style={{ backgroundColor: '#003380', borderColor: '#003380' }}>
            {loading ? "Processing..." : "Submit Review"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ReviewAccountModal;
