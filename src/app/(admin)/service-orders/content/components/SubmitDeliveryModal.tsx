"use client";

import React, { useState, useCallback } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Controller } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import FileUpload from "@/components/FileUpload";
import { SubmitDeliverySchemaType } from "@/lib/validators/service-order.schema";
import { FileAPI } from "@/lib/api/file.api";
import { toast } from "react-toastify";
import { Control } from "react-hook-form";

interface SubmitDeliveryModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: SubmitDeliverySchemaType) => void;
  loading: boolean;
  control: Control<SubmitDeliverySchemaType>;
  handleSubmit: (onSubmit: (values: SubmitDeliverySchemaType) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
  setValue?: (name: keyof SubmitDeliverySchemaType, value: any) => void;
}

const SubmitDeliveryModal: React.FC<SubmitDeliveryModalProps> = ({
  show,
  onHide,
  onSubmit,
  loading,
  control,
  handleSubmit,
  setValue,
}) => {
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = useCallback(async (file: File) => {
    if (!file) return;

    try {
      setUploading(true);
      const response = await FileAPI.uploadSingle(file, {
        prefix: "service-order-delivery",
      });
      
      if (setValue) {
        setValue("submittedFileUrl", response.downloadUrl);
      }
      toast.success("File uploaded successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to upload file");
    } finally {
      setUploading(false);
    }
  }, [setValue]);

  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Submit Delivery</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col xs={12}>
              <Controller
                control={control}
                name="submittedFileUrl"
                render={({ field, fieldState: { error } }) => (
                  <FileUpload
                    title="Delivery File"
                    type="files"
                    required={true}
                    onChange={(file) => {
                      if (file) {
                        handleFileUpload(file);
                      }
                    }}
                    defaultUrl={field.value}
                    error={error?.message}
                  />
                )}
              />
              {uploading && (
                <div className="text-muted small mt-1">
                  <Spinner size="sm" /> Uploading...
                </div>
              )}
              <small className="text-muted">
                Upload the completed work file (video, image, document, etc.)
              </small>
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="creatorFeedback"
                label="Creator Feedback (Optional)"
                rows={4}
                placeholder="Delivered as requested..."
                required={false}
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="info" type="submit" disabled={loading || uploading}>
            {loading && <Spinner />}
            Submit Delivery
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default SubmitDeliveryModal;

