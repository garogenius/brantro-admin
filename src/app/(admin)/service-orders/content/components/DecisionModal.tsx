"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import { SubmitDecisionSchemaType } from "@/lib/validators/service-order.schema";
import { Control } from "react-hook-form";

interface DecisionModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: SubmitDecisionSchemaType) => void;
  loading: boolean;
  control: Control<SubmitDecisionSchemaType>;
  handleSubmit: (onSubmit: (values: SubmitDecisionSchemaType) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
}

const DecisionModal: React.FC<DecisionModalProps> = ({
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
          <Modal.Title className="fs-5">Set Item Decision / Schedule</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col xs={12} md={6}>
              <TextFormInput
                control={control}
                name="startDate"
                label="Start Date"
                type="date"
                required={false}
              />
            </Col>

            <Col xs={12} md={6}>
              <TextFormInput
                control={control}
                name="endDate"
                label="End Date"
                type="date"
                required={false}
              />
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="remark"
                label="Remark (Optional)"
                rows={3}
                placeholder="Decision notes or schedule comments..."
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
            style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
          >
            {loading && <Spinner />}
            Save Decision
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default DecisionModal;
