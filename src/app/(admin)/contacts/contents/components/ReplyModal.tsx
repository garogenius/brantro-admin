"use client";

import React from "react";
import { Modal, Button, Row, Col, Form } from "react-bootstrap";
import { Control } from "react-hook-form";
import { MessageReplySchemaType } from "@/lib/validators/message-reply.schema";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";

interface ReplyModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (e?: React.BaseSyntheticEvent) => void;
  loading: boolean;
  control: Control<MessageReplySchemaType | any>;
}

const ReplyModal: React.FC<ReplyModalProps> = ({ show, onHide, onSubmit, loading, control }) => {
  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Reply Message</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="g-2">
            <Col xs={12}>
              <TextFormInput control={control} name="subject" label="Subject" placeholder="Re: Inquiry" required={true} />
            </Col>
            <Col xs={12}>
              <TextAreaFormInput control={control} name="message" label="Message" rows={5} placeholder="Type your reply..." required={true} />
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading && <Spinner />}
            Send Reply
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ReplyModal;
