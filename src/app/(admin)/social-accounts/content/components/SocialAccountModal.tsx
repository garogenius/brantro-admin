"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Control, Controller } from "react-hook-form";
import { SocialAccountSchemaType } from "@/lib/validators/social-account.schema";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";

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
  // Follower range options
  const followerRanges = [
    { value: "1", label: "1 - 1k" },
    { value: "1000", label: "1k - 3k" },
    { value: "3000", label: "3k - 5k" },
    { value: "5000", label: "5k - 10k" },
    { value: "10000", label: "10k - 50k" },
    { value: "50000", label: "50k - 100k" },
    { value: "100000", label: "100k - 500k" },
    { value: "500000", label: "500k - 1M" },
    { value: "1000000", label: "1M - 1.5M" },
    { value: "1500000", label: "1.5M - 2M" },
    { value: "2000000", label: "2M - 2.5M" },
    { value: "2500000", label: "2.5M - 3M" },
    { value: "3000000", label: "3M+" },
  ];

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
              <SelectFormInput
                control={control}
                name="platform"
                label="Platform"
                placeholder="Select platform"
                required={true}
                options={[
                  { value: "Instagram", label: "Instagram" },
                  { value: "TikTok", label: "TikTok" },
                  { value: "YouTube", label: "YouTube" },
                  { value: "X (Twitter)", label: "X (Twitter)" },
                  { value: "Facebook", label: "Facebook" },
                  { value: "Snapchat", label: "Snapchat" },
                ]}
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

            {/* FOLLOWERS RANGE */}
            <Col md={6}>
              <SelectFormInput
                control={control}
                name="followers"
                label="Followers"
                placeholder="Select follower range"
                required={true}
                options={followerRanges}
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

          <Button 
            variant="primary" 
            type="submit" 
            disabled={loading}
            style={{ 
              backgroundColor: '#003380',
              borderColor: '#003380',
              color: '#ffffff',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#002966';
              e.currentTarget.style.borderColor = '#002966';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#003380';
              e.currentTarget.style.borderColor = '#003380';
            }}
          >
            {loading && <Spinner />}
                {isEditing ? "Update Social Account" : "Add Social Account"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default SocialAccountModal;

