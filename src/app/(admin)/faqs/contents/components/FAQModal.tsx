"use client";

import React from "react";
import { Modal, Button, Row, Col, Form } from "react-bootstrap";
import { Control } from "react-hook-form";
import { FaqSchemaType } from "@/lib/validators/faq.schema";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";

interface FAQModalProps {
  show: boolean;
  isEditing: boolean;
  onHide: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => void;
  loading: boolean;
  control: Control<FaqSchemaType | any>;
}

const FAQModal: React.FC<FAQModalProps> = ({ show, isEditing, onHide, onSubmit, loading, control }) => {
  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">{isEditing ? "Update FAQ" : "Add FAQ"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="g-2">
            <Col xs={12}>
              <TextFormInput control={control} name="title" label="Title" placeholder="How to get house in castle estate?" required={true} />
            </Col>
            <Col xs={12}>
              <TextAreaFormInput control={control} name="description" label="Answer" rows={4} placeholder="Provide the answer..." required={true} />
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading && <Spinner />}
            {isEditing ? "Update FAQ" : "Create FAQ"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default FAQModal;
