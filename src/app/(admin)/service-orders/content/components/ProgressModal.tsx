"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import { UpdateProgressSchemaType } from "@/lib/validators/service-order.schema";
import { Control } from "react-hook-form";

interface ProgressModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: UpdateProgressSchemaType) => void;
  loading: boolean;
  control: Control<UpdateProgressSchemaType>;
  handleSubmit: (onSubmit: (values: UpdateProgressSchemaType) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
}

const ProgressModal: React.FC<ProgressModalProps> = ({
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
          <Modal.Title className="fs-5">Update Item Progress</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col xs={12}>
              <TextFormInput
                control={control}
                name="percent"
                label="Progress Percentage (0 - 100)"
                type="number"
                placeholder="e.g. 50"
                required={true}
              />
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="remark"
                label="Remark / Progress Update Note"
                rows={3}
                placeholder="Brief update on what has been accomplished..."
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
            variant="info"
            type="submit"
            disabled={loading}
          >
            {loading && <Spinner />}
            Update Progress
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ProgressModal;
