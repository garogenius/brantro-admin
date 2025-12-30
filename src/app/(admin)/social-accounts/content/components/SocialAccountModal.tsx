"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Control, Controller } from "react-hook-form";
import { SocialAccountSchemaType } from "@/lib/validators/social-account.schema";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";

interface SocialAccountModalProps {
  show: boolean;
  isEditing: boolean;
  onHide: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => void;
  loading: boolean;
  control: Control<SocialAccountSchemaType | any>;
}

const SocialAccountModal: React.FC<SocialAccountModalProps> = ({
  show,
  isEditing,
  onHide,
  onSubmit,
  loading,
  control,
}) => {
  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">
            {isEditing ? "Update Social Account" : "Add Social Account"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            {/* PLATFORM */}
            <Col md={6}>
              <TextFormInput
                control={control}
                name="platform"
                label="Platform"
                placeholder="e.g. Instagram, Twitter, Facebook"
                required={true}
              />
            </Col>

            {/* HANDLE */}
            <Col md={6}>
              <TextFormInput
                control={control}
                name="handle"
                label="Handle"
                placeholder="e.g. @username"
                required={true}
              />
            </Col>

            {/* PROFILE URL */}
            <Col xs={12}>
              <TextFormInput
                control={control}
                name="profileUrl"
                label="Profile URL"
                placeholder="https://instagram.com/username"
                type="url"
                required={false}
              />
            </Col>

            {/* FOLLOWERS */}
            <Col md={6}>
              <TextFormInput
                control={control}
                name="followers"
                type="number"
                label="Followers"
                placeholder="e.g. 120000"
                required={true}
              />
            </Col>

            {/* IS PRIMARY */}
            <Col md={6}>
              <Controller
                control={control}
                name="isPrimary"
                render={({ field: { onChange, value } }) => (
                  <div className="d-flex align-items-center h-100" style={{ paddingTop: '1.75rem' }}>
                    <Form.Check
                      type="switch"
                      id="isPrimary"
                      label="Set as Primary"
                      checked={value || false}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)}
                    />
                  </div>
                )}
              />
            </Col>

          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>
            Cancel
          </Button>

          <Button variant="primary" type="submit" disabled={loading}>
            {loading && <Spinner />}
                {isEditing ? "Update Social Account" : "Add Social Account"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default SocialAccountModal;

