import React from "react";
import { Modal, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import Spinner from "@/components/Spinner";
import { notificationCreateSchema, NotificationCreateSchemaType } from "@/lib/validators/notification.schema";

interface CreateNotificationModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: NotificationCreateSchemaType) => void;
  loading: boolean;
}

const CreateNotificationModal: React.FC<CreateNotificationModalProps> = ({ show, onHide, onSubmit, loading }) => {
  const { control, handleSubmit, reset } = useForm<NotificationCreateSchemaType>({
    resolver: zodResolver(notificationCreateSchema),
    defaultValues: {
      to: "",
      subject: "",
      body: "",
    },
  });

  React.useEffect(() => {
    if (show) {
      reset({
        to: "",
        subject: "",
        body: "",
      });
    }
  }, [show, reset]);

  const handleFormSubmit = handleSubmit((values) => {
    onSubmit(values);
  });

  return (
    <Modal show={show} onHide={() => { if (!loading) onHide(); }} centered size="lg">
      <Modal.Header closeButton={!loading}>
        <Modal.Title className="fs-5">Post Notification</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form id="create-notification-form" onSubmit={handleFormSubmit}>
          <Row className="g-3">
            <Col xs={12}>
              <TextFormInput 
                control={control} 
                name="to" 
                label="To" 
                placeholder="e.g. USER_ID, user@example.com, or ALL for broadcast" 
              />
            </Col>
            <Col xs={12}>
              <TextFormInput 
                control={control} 
                name="subject" 
                label="Subject" 
                placeholder="Notification Subject" 
              />
            </Col>
            <Col xs={12}>
              <TextAreaFormInput 
                control={control} 
                name="body" 
                label="Message Body" 
                rows={4} 
                placeholder="Type the notification message here..." 
              />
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
          form="create-notification-form"
          disabled={loading}
          style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
        >
          {loading && <Spinner size="sm" className="me-2" />}
          Post Notification
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreateNotificationModal;
