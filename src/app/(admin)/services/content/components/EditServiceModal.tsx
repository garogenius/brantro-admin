"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Control, Controller } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import FileUpload from "@/components/FileUpload";

interface EditServiceModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => void;
  loading: boolean;
  control: Control<any>;
}

const EditServiceModal: React.FC<EditServiceModalProps> = ({
  show,
  onHide,
  onSubmit,
  loading,
  control,
}) => {
  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Update Service</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-2">
            <Col md={6}>
              <TextFormInput
                control={control}
                name="title"
                label="Title"
                placeholder="e.g. Logo Design"
                required={true}
              />
            </Col>
            <Col md={6}>
              <TextFormInput
                control={control}
                name="type"
                label="Type"
                placeholder="e.g. LOGO_DESIGN"
                required={true}
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control}
                name="price"
                type="number"
                label="Price"
                placeholder="e.g. 25000"
                required={true}
              />
            </Col>
            <Col md={6}>
              <TextFormInput
                control={control}
                name="durationDays"
                type="number"
                label="Duration (days)"
                placeholder="e.g. 3"
                required={true}
              />
            </Col>

            <Col md={6}>
              <Controller
                control={control}
                name="sampleFile"
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <FileUpload
                    title="Sample File"
                    type="files"
                    required={false}
                    onChange={onChange}
                    defaultUrl={typeof value === "string" ? value : undefined}
                    error={error?.message}
                  />
                )}
              />
            </Col>
            <Col md={6}>
              <Controller
                control={control}
                name="thumbnailFile"
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <FileUpload
                    title="Thumbnail"
                    type="images"
                    required={false}
                    onChange={onChange}
                    defaultUrl={typeof value === "string" ? value : undefined}
                    error={error?.message}
                  />
                )}
              />
            </Col>

            <Col md={12}>
              <TextFormInput
                control={control}
                name="tags"
                label="Tags"
                placeholder="branding,logo,design"
                required={false}
              />
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="description"
                label="Description"
                rows={3}
                placeholder="Short description about this service"
                required={false}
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
            Update Service
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default EditServiceModal;
