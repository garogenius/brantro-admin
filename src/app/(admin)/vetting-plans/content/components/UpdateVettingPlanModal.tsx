"use client";
import React, { useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import useVettingPlans from "@/hooks/useVettingPlans";
import { VettingPlanModel } from "@/types/vetting-plan.model";

interface UpdateVettingPlanModalProps {
  show: boolean;
  plan: VettingPlanModel | null;
  onHide: () => void;
  onSuccess?: () => void;
}

const UpdateVettingPlanModal = ({ show, onHide, plan, onSuccess }: UpdateVettingPlanModalProps) => {
  const { control, setValue, reset, handleSubmit, handleUpdateVettingPlan, loading } = useVettingPlans();

  useEffect(() => {
    if (plan) {
      setValue("title", plan.title);
      setValue("description", plan.description);
      setValue("price", Number(plan.price));
      setValue("durationHours", plan.durationHours);
      setValue("note", plan.note || "");
    } else {
      reset();
    }
  }, [plan, setValue, reset]);

  const handleHide = () => {
    if (!loading) {
      onHide();
    }
  };

  const onSubmit = async (values: any) => {
    if (!plan) return;
    const updated = await handleUpdateVettingPlan(plan.id, values);
    if (updated) {
      onSuccess?.();
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={handleHide} centered dialogClassName="modal-md">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Update Vetting Plan</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col xs={12}>
              <TextFormInput
                control={control as any}
                name="title"
                label="Title"
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control as any}
                name="price"
                label="Price (NGN)"
                type="number"
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control as any}
                name="durationHours"
                label="Duration (hours)"
                type="number"
              />
            </Col>

            <Col xs={12}>
              <RichTextFormInput
                control={control as any}
                name="description"
                label="Description"
              />
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control as any}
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
            onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "#002966";
                e.currentTarget.style.borderColor = "#002966";
              }
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = "#003380";
                e.currentTarget.style.borderColor = "#003380";
              }
            }}
          >
            {loading && <Spinner />}
            Save Changes
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default UpdateVettingPlanModal;


