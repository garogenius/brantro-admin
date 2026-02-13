"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Control, Controller } from "react-hook-form";
import { CategorySchemaType } from "@/lib/validators/category.schema";
import Spinner from "@/components/Spinner";
import TextIconFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";

interface CategoryModalProps {
  show: boolean;
  isEditing: boolean;
  onHide: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => void; // handleSubmit returned
  loading: boolean;
  control: Control<CategorySchemaType | any>;
}

const CategoryModal: React.FC<CategoryModalProps> = ({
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
            {isEditing ? "Update Category" : "Add Category"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            {/* NAME */}
            <Col md={6}>
              <TextIconFormInput
                control={control}
                name="name"
                label="Name"
                placeholder="e.g. Digital LED Screen Banner"
                required={true}
              />
            </Col>

            {/* TYPE */}
            <Col md={6}>
              <SelectFormInput
                control={control}
                name="type"
                label="Type"
                options={[
                  { value: "TEMPLATE", label: "Template" },
                  { value: "LOCATION", label: "Location" },
                  { value: "SERVICE", label: "Service" },
                  { value: "CREATIVE", label: "Creative" },
                  { value: "OTHER", label: "Other" },
                ]}
                placeholder="Select category type"
                required={true}
              />
            </Col>

            {/* DESCRIPTION */}
            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="description"
                label="Description"
                rows={3}
                placeholder="Short description about this category"
                required={false}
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
            {isEditing ? "Update Category" : "Create Category"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CategoryModal;
