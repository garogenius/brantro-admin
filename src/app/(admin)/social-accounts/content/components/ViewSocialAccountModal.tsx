"use client";

import React from "react";
import { Modal, Button, Row, Col } from "react-bootstrap";
import { SocialAccount } from "@/types/social-account.model";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

interface ViewSocialAccountModalProps {
  show: boolean;
  account: SocialAccount | null;
  onHide: () => void;
}

const ViewSocialAccountModal: React.FC<ViewSocialAccountModalProps> = ({ show, account, onHide }) => {
  if (!account) return null;

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Social Account Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="g-3">
          <Col md={12}>
            <div className="mb-2">
              <strong>Platform:</strong> {account.platform}
            </div>
            <div className="mb-2">
              <strong>Handle:</strong> {account.handle}
            </div>
            <div className="mb-2 d-flex align-items-center gap-2">
              <strong>Followers:</strong>
              <span>{account.followers?.toLocaleString?.() ?? account.followers}</span>
            </div>
            <div className="mb-2 d-flex gap-2">
              <span className={`badge bg-${account.isActive ? 'success' : 'secondary'}`}>{account.isActive ? 'Active' : 'Inactive'}</span>
              {account.isPrimary && <span className="badge" style={{ backgroundColor: '#003380', color: '#fff' }}>Primary</span>}
            </div>
          </Col>

          {account.user && (
            <Col md={12} className="p-2 bg-light rounded">
              <div className="fw-semibold mb-1">User Info</div>
              <div className="small text-muted">{account.user.name}</div>
              <div className="small text-muted">{account.user.emailAddress}</div>
              <div className="small text-muted">{account.user.phoneNumber}</div>
            </Col>
          )}

          {account.profileUrl && (
            <Col md={12}>
              <a href={account.profileUrl} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm w-100 d-flex align-items-center justify-content-center gap-2">
                <IconifyIcon icon="bx:link-external" /> Visit Profile
              </a>
            </Col>
          )}
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ViewSocialAccountModal;
