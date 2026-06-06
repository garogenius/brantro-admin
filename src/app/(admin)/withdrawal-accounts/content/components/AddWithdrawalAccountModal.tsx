"use client";

import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import useWithdrawals from "@/hooks/useWithdrawals";

interface AddWithdrawalAccountModalProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const AddWithdrawalAccountModal = ({ show, onHide, onSuccess }: AddWithdrawalAccountModalProps) => {
  const { createAccount, loading } = useWithdrawals();
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [isDefault, setIsDefault] = useState(false);

  useEffect(() => {
    if (show) {
      setBankName("");
      setAccountNumber("");
      setAccountName("");
      setIsDefault(false);
    }
  }, [show]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankName || !accountNumber || !accountName) return;

    try {
      await createAccount({ bankName, accountNumber, accountName, isDefault });
      onSuccess();
      onHide();
    } catch (err) {
      // Error is handled in the hook
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Withdrawal Account</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Bank Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. Access Bank"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Account Number</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter 10-digit account number"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Account Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. John Doe"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Check
            type="checkbox"
            id="is-default-account"
            label="Set as default withdrawal account"
            checked={isDefault}
            onChange={(e) => setIsDefault(e.target.checked)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            disabled={loading || !bankName || !accountNumber || !accountName}
            style={{ backgroundColor: '#003380', borderColor: '#003380' }}
          >
            {loading ? "Processing..." : "Add Account"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddWithdrawalAccountModal;
