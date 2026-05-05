"use client";

import React, { useState, useCallback } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Controller, Control, useFieldArray } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import FileUpload from "@/components/FileUpload";
import { SubmitRequirementsSchemaType } from "@/lib/validators/service-order.schema";
import { FileAPI } from "@/lib/api/file.api";
import { toast } from "react-toastify";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

interface SubmitRequirementsModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (values: SubmitRequirementsSchemaType) => void;
  loading: boolean;
  control: Control<SubmitRequirementsSchemaType>;
  handleSubmit: (onSubmit: (values: SubmitRequirementsSchemaType) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
  getValues: (name: keyof SubmitRequirementsSchemaType) => any;
  setValue: (name: keyof SubmitRequirementsSchemaType, value: any) => void;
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
  const { fields, append, remove } = useFieldArray({
    control,
    name: "requirements",
  });

  const [uploadingFiles, setUploadingFiles] = useState<Record<number, boolean>>({});

  const handleFileUpload = useCallback(async (file: File, index: number) => {
    if (!file) return;

    try {
      setUploadingFiles((prev) => ({ ...prev, [index]: true }));
      const response = await FileAPI.uploadSingle(file, {
        prefix: "service-order-requirements",
      });

      const currentRequirements = getValues("requirements");
      const updatedRequirements = [...currentRequirements];
      updatedRequirements[index] = {
        ...updatedRequirements[index],
        fileUrl: response.url,
      };
      setValue("requirements", updatedRequirements);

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
          <Modal.Title className="fs-5">Submit Requirements</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ maxHeight: '50vh', overflowY: 'auto', padding: '1rem' }}>
          <Row className="g-2">
            <Col xs={12}>
              <label className="form-label fw-semibold">
                Requirements <span className="text-danger">*</span>
              </label>
              {fields.map((field, index) => (
                <div key={field.id} className="mb-3 p-3 border rounded">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-medium">Requirement {index + 1}</span>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => remove(index)}
                        disabled={loading}
                      >
                        <IconifyIcon icon="bx:trash" />
                      </Button>
                    )}
                  </div>
                  <Row className="g-2">
                    <Col xs={12} md={6}>
                      <TextFormInput
                        control={control}
                        name={`requirements.${index}.title`}
                        label="Title"
                        placeholder="e.g. Brand Name, Logo, Color Scheme"
                        required={true}
                      />
                    </Col>
                    <Col xs={12} md={6}>
                      <TextFormInput
                        control={control}
                        name={`requirements.${index}.value`}
                        label="Value (Text)"
                        placeholder="Enter text value (optional)"
                        required={false}
                      />
                    </Col>
                    <Col xs={12}>
                      <Controller
                        control={control}
                        name={`requirements.${index}.fileUrl`}
                        render={({ field: fileField, fieldState: fileError }) => (
                          <FileUpload
                            title="File (Optional)"
                            type="files"
                            required={false}
                            onChange={(file) => {
                              if (file) {
                                handleFileUpload(file, index);
                              }
                            }}
                            defaultUrl={fileField.value}
                            error={fileError.error?.message}
                          />
                        )}
                      />
                      {uploadingFiles[index] && (
                        <div className="text-muted small mt-1">
                          <Spinner size="sm" /> Uploading...
                        </div>
                      )}
                    </Col>
                  </Row>
                </div>
              ))}
              <Button
                type="button"
                size="sm"
                onClick={() => append({ title: "", value: "" })}
                disabled={loading}
                className="mt-2"
                style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; } }}
                onMouseLeave={(e) => { if (!loading) { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; } }}
              >
                <IconifyIcon icon="bx:plus" className="me-1" />
                Add Requirement
              </Button>
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="requirementsNote"
                label="Requirements Note (Optional)"
                rows={3}
                placeholder="Please follow brand tone..."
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
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: '#003380',
              borderColor: '#003380',
              color: '#ffffff',
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#002966';
                e.currentTarget.style.borderColor = '#002966';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.backgroundColor = '#003380';
                e.currentTarget.style.borderColor = '#003380';
              }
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

