"use client";

import React from "react";
import { Modal, Button } from "react-bootstrap";
import { Faq } from "@/types/faq.model";

export default function FAQViewModal({ show, onHide, faq }: { show: boolean; onHide: () => void; faq?: Faq }) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title className="fs-5">FAQ Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!faq ? (
          <div>Loading...</div>
        ) : (
          <div>
            <h5 className="mb-2">{faq.title}</h5>
            <p className="mb-0 text-muted" style={{ whiteSpace: 'pre-wrap' }}>{faq.description}</p>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}
