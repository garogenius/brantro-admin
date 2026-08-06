"use client";

import React, { useState, useCallback } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Controller, Control, useFieldArray } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import FileUpload from "@/components/FileUpload";
import { SubmitItemDeliverySchemaType } from "@/lib/validators/service-order.schema";
import { FileAPI } from "@/lib/api/file.api";
import { toast } from "react-toastify";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

interface SubmitDeliveryModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: SubmitItemDeliverySchemaType | any) => void;
  loading: boolean;
  control: Control<SubmitItemDeliverySchemaType | any> | any;
  handleSubmit: (onSubmit: (values: any) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
  getValues: any;
  setValue: any;
}

const SubmitDeliveryModal: React.FC<SubmitDeliveryModalProps> = ({
  show,
  onHide,
  onSubmit,
  loading,
  control,
  handleSubmit,
  getValues,
  setValue,
}) => {
  const { fields: attachmentFields, append: appendAttachment, remove: removeAttachment } = useFieldArray({
    control,
    name: "attachments",
  });

  const [uploadingFiles, setUploadingFiles] = useState<Record<number, boolean>>({});

  const handleFileUpload = useCallback(async (file: File, index: number) => {
    if (!file) return;

    try {
      setUploadingFiles((prev) => ({ ...prev, [index]: true }));
      const response = await FileAPI.uploadSingle(file, {
        prefix: "service-order-delivery",
      });

      const currentAttachments = getValues("attachments") || [];
      const updatedAttachments = [...currentAttachments];
      updatedAttachments[index] = {
        id: response.id || String(index + 1),
        name: [file.name],
        mimeType: file.type || "application/octet-stream",
        size: file.size || 0,
        url: response.url,
      };
      setValue("attachments", updatedAttachments);

      toast.success("Delivery file uploaded successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to upload delivery file");
    } finally {
      setUploadingFiles((prev) => ({ ...prev, [index]: false }));
    }
  }, [getValues, setValue]);

  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered dialogClassName="modal-600">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Submit Item Delivery</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: "65vh", overflowY: "auto", padding: "1.2rem" }}>
          <Row className="g-3">
            {/* Feedback / Delivery Notes */}
            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="feedback"
                label="Delivery Notes / Feedback"
                rows={4}
                placeholder="Here is the completed work as requested..."
                required={false}
              />
            </Col>

            {/* Attachments Section */}
            <Col xs={12}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <label className="form-label fw-semibold mb-0">Delivery Attachments</label>
                <Button
                  type="button"
                  size="sm"
                  variant="info"
                  onClick={() => appendAttachment({ id: String((attachmentFields?.length || 0) + 1), name: [""], mimeType: "", size: 0, url: "" })}
                  disabled={loading}
                >
                  <IconifyIcon icon="bx:plus" className="me-1" /> Add Attachment
                </Button>
              </div>

              {attachmentFields.map((field, index) => {
                const currentAttachments = getValues("attachments") || [];
                const currentAttachment = currentAttachments[index] || {};
                return (
                  <div key={field.id} className="mb-3 p-3 border rounded bg-light-subtle">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-medium small">Attachment #{index + 1}</span>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => removeAttachment(index)}
                        disabled={loading}
                      >
                        <IconifyIcon icon="bx:trash" />
                      </Button>
                    </div>
                    <Controller
                      control={control}
                      name={`attachments.${index}.url`}
                      render={({ field: fileField, fieldState: fileError }) => (
                        <FileUpload
                          title="Upload Completed Asset"
                          type="files"
                          required={true}
                          onChange={(file) => {
                            if (file) {
                              handleFileUpload(file, index);
                            }
                          }}
                          defaultUrl={fileField.value || currentAttachment.url}
                          error={fileError.error?.message}
                        />
                      )}
                    />
                    {uploadingFiles[index] && (
                      <div className="text-muted small mt-1 d-flex align-items-center gap-1">
                        <Spinner size="sm" /> Uploading to server...
                      </div>
                    )}
                    {currentAttachment.url && (
                      <div className="small text-success mt-1 text-truncate">
                        Uploaded: {currentAttachment.name?.[0] || currentAttachment.url}
                      </div>
                    )}
                  </div>
                );
              })}
              {attachmentFields.length === 0 && (
                <div className="text-muted small border border-dashed rounded p-3 text-center">
                  Click &quot;Add Attachment&quot; above to upload your completed work files.
                </div>
              )}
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
            disabled={loading || Object.values(uploadingFiles).some((v) => v)}
          >
            {loading && <Spinner />}
            Submit Delivery
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default SubmitDeliveryModal;
