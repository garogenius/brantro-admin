"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import { CompleteOrderSchemaType } from "@/lib/validators/service-order.schema";
import { Control } from "react-hook-form";

interface CompleteOrderModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: CompleteOrderSchemaType) => void;
  loading: boolean;
  control: Control<CompleteOrderSchemaType>;
  handleSubmit: (onSubmit: (values: CompleteOrderSchemaType) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
}

const CompleteOrderModal: React.FC<CompleteOrderModalProps> = ({
  show,
  onHide,
  onSubmit,
  loading,
  control,
  handleSubmit,
}) => {
  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Complete Order</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="advertiserFeedback"
                label="Feedback (Optional)"
                rows={4}
                placeholder="Excellent work!..."
                required={false}
              />
              <small className="text-muted">
                Provide feedback about the completed work. This will mark the order as completed.
              </small>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="success" type="submit" disabled={loading}>
            {loading && <Spinner />}
            Complete Order
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CompleteOrderModal;

