"use client";

import React from "react";
import { Modal, Button, Badge } from "react-bootstrap";
import { WalletTransactionModel } from "@/types/wallet.model";
import { formatCurrency } from "@/types/utils";

interface TransactionDetailsModalProps {
  show: boolean;
  transaction: WalletTransactionModel | undefined;
  onHide: () => void;
}

const TransactionDetailsModal: React.FC<TransactionDetailsModalProps> = ({
  show,
  transaction,
  onHide,
}) => {
  if (!transaction) return null;

  const getTypeBadge = () => {
    return transaction.type === 'CREDIT' ? (
      <Badge bg="success">Credit</Badge>
    ) : (
      <Badge bg="danger">Debit</Badge>
    );
  };

  const getStatusBadge = () => {
    switch (transaction.status) {
      case 'PENDING':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
      case 'COMPLETED':
        return <Badge bg="success">Completed</Badge>;
      case 'FAILED':
        return <Badge bg="danger">Failed</Badge>;
      default:
        return <Badge bg="secondary">{transaction.status}</Badge>;
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title className="fs-5">Transaction Details</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="mb-3">
          <strong>Transaction ID:</strong> {transaction.id}
        </div>
        <div className="mb-3">
          <strong>Type:</strong> {getTypeBadge()}
        </div>
        <div className="mb-3">
          <strong>Amount:</strong>{' '}
          <span className={transaction.type === 'CREDIT' ? 'text-success' : 'text-danger'}>
            {transaction.type === 'CREDIT' ? '+' : '-'}{formatCurrency(transaction.amount)}
          </span>
        </div>
        <div className="mb-3">
          <strong>Reference:</strong> <code>{transaction.reference}</code>
        </div>
        <div className="mb-3">
          <strong>Status:</strong> {getStatusBadge()}
        </div>
        {transaction.description && (
          <div className="mb-3">
            <strong>Description:</strong> {transaction.description}
          </div>
        )}
        <div className="mb-3">
          <strong>Date:</strong> {transaction.createdAt ? new Date(transaction.createdAt).toLocaleString() : '-'}
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="light" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default TransactionDetailsModal;
