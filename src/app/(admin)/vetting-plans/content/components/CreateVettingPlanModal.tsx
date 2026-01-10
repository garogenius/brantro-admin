"use client";

import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import useVettingPlans from "@/hooks/useVettingPlans";

interface CreateVettingPlanModalProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
}

const CreateVettingPlanModal = ({ show, onHide }: CreateVettingPlanModalProps) => {
  const { control, handleSubmit, loading, handleCreateVettingPlan } = useVettingPlans();

  const onSubmit = async (values: any) => {
    const created = await handleCreateVettingPlan(values);
    if (created) {
      onSuccess?.();
      onHide();
    }
  };

  const handleHide = () => {
    if (!loading) {
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={handleHide} centered dialogClassName="modal-md">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Create Vetting Plan</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col xs={12}>
              <TextFormInput
                control={control}
                name="title"
                label="Title"
                placeholder="e.g. Express Vetting"
              />
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="description"
                label="Description"
                rows={3}
                placeholder="Describe this plan"
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control}
                name="price"
                label="Price (NGN)"
                type="number"
                placeholder="e.g. 150000"
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control}
                name="durationHours"
                label="Duration (hours)"
                type="number"
                placeholder="e.g. 336"
              />
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="note"
                label="Note (Optional)"
                rows={3}
                required={false}
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={handleHide} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: "#003380",
              borderColor: "#003380",
              color: "#ffffff",
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "#002966";
                e.currentTarget.style.borderColor = "#002966";
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "#003380";
                e.currentTarget.style.borderColor = "#003380";
              }
            }}
          >
            {loading && <Spinner />}
            Create Plan
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CreateVettingPlanModal;

