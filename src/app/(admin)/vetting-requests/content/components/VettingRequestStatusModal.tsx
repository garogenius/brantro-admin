"use client";

 import { useEffect } from "react";
 import { Modal, Button, Form } from "react-bootstrap";
 import { useForm } from "react-hook-form";
 import TextAreaFormInput from "@/components/form/TextAreaFormInput";
 import Spinner from "@/components/Spinner";

interface VettingRequestStatusFormValues {
  status: string;
  feedback: string;
}

interface VettingRequestStatusModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: VettingRequestStatusFormValues) => Promise<void>;
  loading?: boolean;
  initialStatus?: string;
  initialFeedback?: string;
}

const STATUS_OPTIONS = [
  "IN_REVIEW",
  "APPROVED",
  "REJECTED",
  "REQUIRES_UPDATE",
  "CANCELLED",
  "PAID",
  "SUBMITTED",
];

const VettingRequestStatusModal = ({
  show,
  onHide,
  onSubmit,
  loading = false,
  initialStatus,
  initialFeedback,
}: VettingRequestStatusModalProps) => {
  const { control, register, handleSubmit, reset } = useForm<VettingRequestStatusFormValues>({
    defaultValues: {
      status: initialStatus || "IN_REVIEW",
      feedback: initialFeedback || "",
    },
  });

  useEffect(() => {
    reset({
      status: initialStatus || "IN_REVIEW",
      feedback: initialFeedback || "",
    });
  }, [initialStatus, initialFeedback, reset]);

  const handleHide = () => {
    if (!loading) {
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={handleHide} centered dialogClassName="modal-md">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Update Request Status</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select {...register("status", { required: true })}>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, " ")}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <TextAreaFormInput
            control={control}
            name="feedback"
            label="Feedback"
            rows={3}
            required={false}
          />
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
              color: "#fff",
            }}
          >
            {loading && <Spinner size="sm" className="me-2" />}
            Save
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default VettingRequestStatusModal;

