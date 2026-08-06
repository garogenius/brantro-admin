"use client";

import React, { useState, useCallback } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Controller, Control, useFieldArray } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import FileUpload from "@/components/FileUpload";
import { SubmitItemRequirementsSchemaType } from "@/lib/validators/service-order.schema";
import { FileAPI } from "@/lib/api/file.api";
import { toast } from "react-toastify";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

interface SubmitRequirementsModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: SubmitItemRequirementsSchemaType | any) => void;
  loading: boolean;
  control: Control<SubmitItemRequirementsSchemaType | any> | any;
  handleSubmit: (onSubmit: (values: any) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
  getValues: any;
  setValue: any;
}

const SubmitRequirementsModal: React.FC<SubmitRequirementsModalProps> = ({
  show,
  onHide,
  onSubmit,
  loading,
  control,
  handleSubmit,
  getValues,
  setValue,
}) => {
  const { fields: linkFields, append: appendLink, remove: removeLink } = useFieldArray({
    control,
    name: "links",
  });

  const { fields: fileFields, append: appendFile, remove: removeFile } = useFieldArray({
    control,
    name: "files",
  });

  const [uploadingFiles, setUploadingFiles] = useState<Record<number, boolean>>({});

  const handleFileUpload = useCallback(async (file: File, index: number) => {
    if (!file) return;

    try {
      setUploadingFiles((prev) => ({ ...prev, [index]: true }));
      const response = await FileAPI.uploadSingle(file, {
        prefix: "service-order-requirements",
      });

      const currentFiles = getValues("files") || [];
      const updatedFiles = [...currentFiles];
      updatedFiles[index] = {
        id: response.id || String(index + 1),
        name: [file.name],
        mimeType: file.type || "application/octet-stream",
        size: file.size || 0,
        url: response.url,
      };
      setValue("files", updatedFiles);

      toast.success("File uploaded successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to upload file");
    } finally {
      setUploadingFiles((prev) => ({ ...prev, [index]: false }));
    }
  }, [getValues, setValue]);

  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered dialogClassName="modal-600">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Submit Item Requirements</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ maxHeight: "65vh", overflowY: "auto", padding: "1.2rem" }}>
          <Row className="g-3">
            {/* Description */}
            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="description"
                label="Description / Instructions"
                rows={4}
                placeholder="Detailed explanation of what needs to be created or delivered..."
                required={true}
              />
            </Col>

            {/* Links Section */}
            <Col xs={12}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <label className="form-label fw-semibold mb-0">Reference Links (Optional)</label>
                <Button
                  type="button"
                  variant="outline-primary"
                  size="sm"
                  onClick={() => appendLink("")}
                  disabled={loading}
                >
                  <IconifyIcon icon="bx:plus" className="me-1" /> Add Link
                </Button>
              </div>
              {linkFields.map((field, idx) => (
                <div key={field.id} className="d-flex gap-2 mb-2">
                  <div className="flex-grow-1">
                    <TextFormInput
                      control={control}
                      name={`links.${idx}`}
                      label=""
                      placeholder="https://example.com/brand-guidelines"
                      required={false}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline-danger"
                    size="sm"
                    className="align-self-start"
                    style={{ marginTop: "2px" }}
                    onClick={() => removeLink(idx)}
                    disabled={loading}
                  >
                    <IconifyIcon icon="bx:trash" />
                  </Button>
                </div>
              ))}
            </Col>

            {/* Files Section */}
            <Col xs={12}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <label className="form-label fw-semibold mb-0">Attached Files & Assets</label>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => appendFile({ id: String((fileFields?.length || 0) + 1), name: [""], mimeType: "", size: 0, url: "" })}
                  disabled={loading}
                  style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                >
                  <IconifyIcon icon="bx:plus" className="me-1" /> Add File
                </Button>
              </div>

              {fileFields.map((field, index) => {
                const currentFiles = getValues("files") || [];
                const currentFile = currentFiles[index] || {};
                return (
                  <div key={field.id} className="mb-3 p-3 border rounded bg-light-subtle">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-medium small">Attachment #{index + 1}</span>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => removeFile(index)}
                        disabled={loading}
                      >
                        <IconifyIcon icon="bx:trash" />
                      </Button>
                    </div>
                    <Controller
                      control={control}
                      name={`files.${index}.url`}
                      render={({ field: fileField, fieldState: fileError }) => (
                        <FileUpload
                          title="Upload Asset / File"
                          type="files"
                          required={false}
                          onChange={(file) => {
                            if (file) {
                              handleFileUpload(file, index);
                            }
                          }}
                          defaultUrl={fileField.value || currentFile.url}
                          error={fileError.error?.message}
                        />
                      )}
                    />
                    {uploadingFiles[index] && (
                      <div className="text-muted small mt-1 d-flex align-items-center gap-1">
                        <Spinner size="sm" /> Uploading to server...
                      </div>
                    )}
                    {currentFile.url && (
                      <div className="small text-success mt-1 text-truncate">
                        Uploaded: {currentFile.name?.[0] || currentFile.url}
                      </div>
                    )}
                  </div>
                );
              })}
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || Object.values(uploadingFiles).some((v) => v)}
            style={{
              backgroundColor: "#003380",
              borderColor: "#003380",
              color: "#ffffff",
            }}
          >
            {loading && <Spinner />}
            Submit Requirements
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default SubmitRequirementsModal;
