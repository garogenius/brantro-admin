"use client";

import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import useWithdrawals from "@/hooks/useWithdrawals";

interface RequestWithdrawalModalProps {
  show: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

const RequestWithdrawalModal = ({ show, onHide, onSuccess }: RequestWithdrawalModalProps) => {
  const { createRequest, searchAccounts, accounts, loading, fetching } = useWithdrawals();
  const [amount, setAmount] = useState<number | "">("");
  const [accountId, setAccountId] = useState<number | "">("");

  useEffect(() => {
    if (show) {
      setAmount("");
      setAccountId("");
      searchAccounts("", 0); // Load accounts
    }
  }, [show, searchAccounts]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !accountId) return;

    try {
      await createRequest(Number(amount), Number(accountId));
      onSuccess();
      onHide();
    } catch (err) {
      // Error is handled in the hook
    }
  };

  const activeAccounts = accounts.filter(acc => acc.status === "APPROVED");

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Request Withdrawal</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Withdrawal Amount</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter amount to withdraw"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || "")}
              required
              min={100} // Example minimum
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Select Withdrawal Account</Form.Label>
            {fetching ? (
              <p className="text-muted small">Loading your accounts...</p>
            ) : activeAccounts.length === 0 ? (
              <p className="text-danger small">No approved withdrawal accounts found. Please add an account first.</p>
            ) : (
              <Form.Select
                value={accountId}
                onChange={(e) => setAccountId(Number(e.target.value))}
                required
              >
                <option value="">-- Select an Account --</option>
                {activeAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.bankName} - {acc.accountNumber} ({acc.accountName})
                  </option>
                ))}
              </Form.Select>
            )}
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            disabled={loading || !amount || !accountId || activeAccounts.length === 0}
            style={{ backgroundColor: '#003380', borderColor: '#003380' }}
          >
            {loading ? "Processing..." : "Submit Request"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default RequestWithdrawalModal;
