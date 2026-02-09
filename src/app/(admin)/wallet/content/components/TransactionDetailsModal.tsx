"use client";

import React from "react";
import { Modal, Button } from "react-bootstrap";
import { WalletTransactionModel } from "@/types/wallet.model";
import { formatCurrency } from "@/types/utils";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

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

  const isCredit = transaction.type === "CREDIT";

  return (
    <Modal show={show} onHide={onHide} centered className="transaction-details-modal">
      <Modal.Body className="p-4">
        <div className="text-center mb-4">
          <div
            className={`avatar-xl mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center ${isCredit ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}
            style={{ width: '80px', height: '80px' }}
          >
            <IconifyIcon
              icon={isCredit ? "solar:arrow-down-bold-duotone" : "solar:arrow-up-bold-duotone"}
              className="fs-40"
            />
          </div>
          <h4 className="fw-bold mb-1">
            {isCredit ? "Received" : "Spent"}
          </h4>
          <h2 className={`fw-bold mb-0 ${isCredit ? 'text-success' : 'text-danger'}`}>
            {isCredit ? '+' : '-'}{formatCurrency(transaction.amount)}
          </h2>
        </div>

        <div className="border-top pt-4">
          <div className="row g-3">
            <div className="col-6">
              <p className="text-muted small mb-1">Transaction ID</p>
              <p className="fw-semibold mb-0">#{transaction.id}</p>
            </div>
            <div className="col-6 text-end">
              <p className="text-muted small mb-1">Type</p>
              <span className={`badge ${isCredit ? 'bg-success' : 'bg-danger'}`}>
                {transaction.type}
              </span>
            </div>
            <div className="col-12">
              <p className="text-muted small mb-1">Reference</p>
              <p className="fw-medium mb-0 text-break bg-light p-2 rounded small">
                <code>{transaction.reference}</code>
              </p>
            </div>
            {transaction.description && (
              <div className="col-12">
                <p className="text-muted small mb-1">Description</p>
                <p className="fw-medium mb-0">{transaction.description}</p>
              </div>
            )}
            <div className="col-12">
              <p className="text-muted small mb-1">Date & Time</p>
              <p className="fw-medium mb-0">
                {transaction.createdAt ? new Date(transaction.createdAt).toLocaleString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                }) : '-'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Button
            variant="primary"
            className="w-100 py-2 fw-bold"
            onClick={onHide}
            style={{ backgroundColor: '#003380', borderColor: '#003380' }}
          >
            Done
          </Button>
          <button className="btn btn-link text-muted mt-2 small text-decoration-none">
            <IconifyIcon icon="bx:share-alt" className="me-1" /> Share Receipt
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default TransactionDetailsModal;

