"use client";

import React from "react";
import { Modal, Button, Row, Col, Badge, ListGroup } from "react-bootstrap";
import { ContactMessage } from "@/types/message.model";

export default function MessageViewModal({ show, onHide, message }: { show: boolean; onHide: () => void; message?: ContactMessage }) {
  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="d-flex align-items-center gap-2">
          <span className="fs-5">{message ? `Message from ${message.name}` : "Message Details"}</span>
          {message?.status && (
            <Badge className="text-uppercase" style={message.status === "REPLIED" ? { backgroundColor: '#198754', color: '#fff' } : { backgroundColor: '#003380', color: '#fff' }}>
              {message.status}
            </Badge>
          )}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!message ? (
          <div className="py-4 text-center text-muted">Loading...</div>
        ) : (
          <div className="d-flex flex-column gap-4">
            <Row className="g-2 align-items-center">
              <Col xs="auto">
                <div className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center" style={{ width: 48, height: 48 }}>
                  <span className="fw-semibold">{message.name?.[0]?.toUpperCase() || "?"}</span>
                </div>
              </Col>
              <Col>
                <div className="d-flex flex-wrap gap-2 align-items-center">
                  <span className="fw-semibold">{message.name}</span>
                  {message.emailAddress && (
                    <a href={`mailto:${message.emailAddress}`} className="text-decoration-none text-muted">{message.emailAddress}</a>
                  )}
                  {message.phoneNumber && (
                    <span className="text-muted">• <a href={`tel:${message.phoneNumber}`} className="text-muted text-decoration-none">{message.phoneNumber}</a></span>
                  )}
                </div>
                <div className="text-muted small mt-1">
                  {message.createdAt && new Date(message.createdAt).toLocaleString()}
                  {message.address ? ` • ${message.address}` : ""}
                </div>
              </Col>
            </Row>

            <div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <span className="badge bg-light text-dark border">Subject</span>
                <h5 className="mb-0">{message.subject || "Message"}</h5>
              </div>
              <div className="border rounded p-3 bg-light-subtle" style={{ maxHeight: 300, overflow: "auto" }}>
                <div className="text-muted small mb-1">Message</div>
                <div style={{ whiteSpace: "pre-wrap" }}>{message.message}</div>
              </div>
            </div>

            {message.replies && message.replies.length > 0 && (
              <div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge" style={{ backgroundColor: '#003380', color: '#fff' }}>Previous Replies</span>
                </div>
                <ListGroup variant="flush" className="border rounded">
                  {message.replies.map((r, idx) => (
                    <ListGroup.Item key={idx} className="bg-transparent">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <div className="fw-semibold">{r.subject || "Reply"}</div>
                          <div className="text-muted" style={{ whiteSpace: "pre-wrap" }}>{r.message}</div>
                        </div>
                        <div className="text-muted small ms-3">{r.createdAt ? new Date(r.createdAt).toLocaleString() : ""}</div>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            )}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer className="justify-content-end">
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}
