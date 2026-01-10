"use client";

import { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import Spinner from "@/components/Spinner";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import TextFormInput from "@/components/form/TextFormInput";
import FileUpload from "@/components/FileUpload";
import { VettingPlanAPI } from "@/lib/api/vetting.api";
import { FileAPI } from "@/lib/api/file.api";
import { VettingRequestModel } from "@/types/vetting-request.model";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

export interface VettingRequestFormValues {
  vettingId: number | "";
  paymentMethod: string;
  currency: string;
  remark?: string;
  documents: Array<{
    title: string;
    fileUrl: string;
    note?: string;
  }>;
}

interface VettingRequestFormModalProps {
  show: boolean;
  onHide: () => void;
  initialData?: VettingRequestModel;
  onSubmit: (values: VettingRequestFormValues) => Promise<void>;
  loading?: boolean;
  isUpdate?: boolean;
}

const PAYMENT_METHODS = ["Wallet", "Card", "Transfer", "USSD"];

const VettingRequestFormModal = ({
  show,
  onHide,
  initialData,
  onSubmit,
  loading = false,
  isUpdate = false,
}: VettingRequestFormModalProps) => {
  const [plans, setPlans] = useState<VettingRequestModel["vetting"][]>([]);
  const [uploadingFiles, setUploadingFiles] = useState<Record<number, boolean>>({});

  const { control, handleSubmit, reset, register, setValue } = useForm<VettingRequestFormValues>({
    defaultValues: {
      vettingId: "",
      paymentMethod: "Card",
      currency: "NGN",
      remark: "",
      documents: [{ title: "", fileUrl: "", note: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "documents",
  });

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const response = await VettingPlanAPI.list({ page: 0, size: 100 });
        if (response?.success) {
          const payload = response.payload as any;
          setPlans(payload?.page || []);
        }
      } catch (error) {
        console.error("Failed to load plans", error);
      }
    };
    loadPlans();
  }, []);

  useEffect(() => {
    if (!initialData) {
      reset({
        vettingId: "",
        paymentMethod: "Card",
        currency: "NGN",
        remark: "",
        documents: [{ title: "", fileUrl: "", note: "" }],
      });
      return;
    }

    reset({
      vettingId: initialData.vettingId,
      paymentMethod: initialData.paymentMethod || "Card",
      currency: initialData.currency || "NGN",
      remark: initialData.remark || "",
      documents:
        initialData.documents?.length
          ? initialData.documents.map((doc) => ({
              title: doc.title,
              fileUrl: doc.fileUrl,
              note: doc.note || "",
            }))
          : [{ title: "", fileUrl: "", note: "" }],
    });
  }, [initialData, reset]);

  const handleFileSelection = async (file: File, index: number) => {
    if (!file) return;
    try {
      setUploadingFiles((prev) => ({ ...prev, [index]: true }));
      const response = await FileAPI.uploadSingle(file, {
        prefix: "vetting-requests",
      });
      setValue(`documents.${index}.fileUrl`, response.url);
    } catch (error) {
      console.error("Upload failed", error);
    } finally {
      setUploadingFiles((prev) => ({ ...prev, [index]: false }));
    }
  };

  const submitForm = async (values: VettingRequestFormValues) => {
    await onSubmit(values);
  };

  const handleHide = () => {
    if (!loading) {
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={handleHide} centered size="lg" dialogClassName="modal-850">
      <Form onSubmit={handleSubmit(submitForm)}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">{isUpdate ? "Update Vetting Request" : "Create Vetting Request"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {!isUpdate && (
            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Vetting Plan</Form.Label>
                  <Form.Select {...register("vettingId", { required: true })}>
                    <option value="">Select plan</option>
                    {plans.map((plan) => (
                      <option key={plan?.id} value={plan.id}>
                        {plan?.title}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Payment Method</Form.Label>
                  <Form.Select {...register("paymentMethod", { required: true })}>
                    {PAYMENT_METHODS.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          )}

          <Row className="g-3">
            <Col md={6}>
              <TextFormInput
                control={control}
                name="currency"
                label="Currency"
                readOnly
              />
            </Col>
            <Col md={6}>
              <TextAreaFormInput
                control={control}
                name="remark"
                label="Remark (Optional)"
                rows={3}
                required={false}
              />
            </Col>
          </Row>

          <div className="mt-3">
            {fields.map((field, index) => (
              <div key={field.id} className="border rounded p-3 mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <p className="fw-semibold mb-0">Document {index + 1}</p>
                  {fields.length > 1 && (
                    <Button variant="link" className="text-danger p-0" onClick={() => remove(index)}>
                      Remove
                    </Button>
                  )}
                </div>
                <Row className="g-3">
                  <Col md={4}>
                    <TextFormInput
                      control={control}
                      name={`documents.${index}.title`}
                      label="Title"
                    />
                  </Col>
                  <Col md={4}>
                    <TextFormInput
                      control={control}
                      name={`documents.${index}.note`}
                      label="Note"
                      placeholder="Optional note"
                      required={false}
                    />
                  </Col>
                  <Col md={4}>
                    <Controller
                      control={control}
                      name={`documents.${index}.fileUrl`}
                      render={({ field }) => (
                        <FileUpload
                          title="Document"
                          type="files"
                          required={true}
                          defaultUrl={field.value}
                          onChange={(file) => {
                            if (file) handleFileSelection(file, index);
                          }}
                        />
                      )}
                    />
                    {uploadingFiles[index] && (
                      <div className="mt-2 text-muted small d-flex align-items-center gap-2">
                        <Spinner size="sm" />
                        Uploading...
                      </div>
                    )}
                  </Col>
                </Row>
              </div>
            ))}
            <Button
              type="button"
              variant="link"
              className="text-primary d-flex align-items-center gap-1"
              onClick={() => append({ title: "", fileUrl: "", note: "" })}
            >
              <IconifyIcon icon="bx:plus" /> Add Document
            </Button>
          </div>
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
            {loading && <Spinner />}
            {isUpdate ? "Update Request" : "Submit Request"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default VettingRequestFormModal;

