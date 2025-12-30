"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Control } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import { AnnouncementSchemaType } from "@/lib/validators/announcement.schema";

interface Props {
  show: boolean;
  isEditing: boolean;
  onHide: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => void;
  loading: boolean;
  control: Control<AnnouncementSchemaType | any>;
}

const roles = [
  { value: "USER", label: "User" },
  { value: "HOST", label: "Host" },
  { value: "DESIGNER", label: "Designer" },
];

const AnnouncementModal: React.FC<Props> = ({ show, isEditing, onHide, onSubmit, loading, control }) => {
  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">{isEditing ? "Update Announcement" : "Add Announcement"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={8}>
              <TextFormInput control={control} name="title" label="Title" placeholder="e.g. Platform Update" required={true} />
            </Col>
            <Col md={4}>
              <SelectFormInput control={control} name="audience" label="Audience" options={roles} placeholder="Select audience" required={true} />
            </Col>
            <Col md={6}>
              <TextFormInput control={control} name="category" label="Category" placeholder="e.g. home" required={false} />
            </Col>
            <Col md={6}>
              <TextFormInput control={control} name="actionText" label="Action Text" placeholder="e.g. Join Now" required={false} />
            </Col>
            <Col xs={12}>
              <TextFormInput control={control} name="actionURL" label="Action URL" placeholder="https://example.com" required={false} />
            </Col>
            <Col xs={12}>
              <TextAreaFormInput control={control} name="description" label="Description" rows={4} placeholder="Write the announcement details..." required={true} />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading && <Spinner />}
            {isEditing ? "Update Announcement" : "Create Announcement"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AnnouncementModal;
