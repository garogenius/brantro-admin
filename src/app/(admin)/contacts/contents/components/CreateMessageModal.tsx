import React from "react";
import { Modal, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import Spinner from "@/components/Spinner";
import { messageInitiateSchema, MessageInitiateSchemaType } from "@/lib/validators/message.schema";
import { useAuthStore } from "@/store/auth.store";

interface CreateMessageModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: MessageInitiateSchemaType) => void;
  loading: boolean;
}

const CreateMessageModal: React.FC<CreateMessageModalProps> = ({ show, onHide, onSubmit, loading }) => {
  const user = useAuthStore((s) => s.user);

  const { control, handleSubmit, reset } = useForm<MessageInitiateSchemaType>({
    resolver: zodResolver(messageInitiateSchema),
    defaultValues: {
      name: user?.name || "",
      phoneNumber: user?.phoneNumber || "",
      emailAddress: user?.email || "",
      address: user?.address || "",
      subject: "",
      message: "",
    },
  });

  // Re-initialize default values when modal shows if needed, but since we default from store it's fine.
  React.useEffect(() => {
    if (show) {
      reset({
        name: user?.name || "",
        phoneNumber: user?.phoneNumber || "",
        emailAddress: user?.email || "",
        address: user?.address || "",
        subject: "",
        message: "",
      });
    }
  }, [show, reset, user]);

  const handleFormSubmit = handleSubmit((values) => {
    onSubmit(values);
  });

  return (
    <Modal show={show} onHide={() => { if (!loading) onHide(); }} centered size="lg">
      <Modal.Header closeButton={!loading}>
        <Modal.Title className="fs-5">New Message</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form id="create-message-form" onSubmit={handleFormSubmit}>
          <Row className="g-3">
            <Col md={6}>
              <TextFormInput control={control} name="name" label="Full Name" placeholder="e.g. John Doe" />
            </Col>
            <Col md={6}>
              <TextFormInput control={control} name="phoneNumber" label="Phone Number" placeholder="e.g. 08012345678" />
            </Col>
            <Col md={6}>
              <TextFormInput control={control} name="emailAddress" label="Email Address" placeholder="e.g. user@example.com" />
            </Col>
            <Col md={6}>
              <TextFormInput control={control} name="address" label="Address" placeholder="e.g. Lagos, Nigeria" />
            </Col>
            <Col xs={12}>
              <TextFormInput control={control} name="subject" label="Subject" placeholder="Brief subject" />
            </Col>
            <Col xs={12}>
              <TextAreaFormInput control={control} name="message" label="Message" rows={4} placeholder="Type your message here..." />
            </Col>
          </Row>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="light" onClick={onHide} disabled={loading}>
          Cancel
        </Button>
        <Button
          type="submit"
          form="create-message-form"
          disabled={loading}
          style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
        >
          {loading && <Spinner size="sm" className="me-2" />}
          Send Message
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreateMessageModal;
