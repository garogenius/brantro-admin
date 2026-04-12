"use client";

import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { Controller } from "react-hook-form";
import Spinner from "@/components/Spinner";
import SelectFormInput from "@/components/form/SelectFormInput";
import FileUpload from "@/components/FileUpload";
import useCampaignProofs from "@/hooks/useCampaignProofs";
import useAdPlacements from "@/hooks/useAdPlacements";

interface UploadProofModalProps {
  show: boolean;
  onHide: () => void;
  preselectedBookingId?: number;
}

const UploadProofModal: React.FC<UploadProofModalProps> = ({
  show,
  onHide,
  preselectedBookingId,
}) => {
  const { control, uploadProof, loading, setValue } = useCampaignProofs();
  const { adPlacements, getAdPlacements } = useAdPlacements();
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string>("");

  useEffect(() => {
    if (show) {
      getAdPlacements();
      if (preselectedBookingId) {
        setValue("bookingId", preselectedBookingId.toString());
      }
    }
  }, [show, getAdPlacements, preselectedBookingId, setValue]);

  const handleFileChange = (file: File | null) => {
    if (file) {
      // In production, upload to your file storage and get URL
      // For now, create a temporary URL
      const tempUrl = URL.createObjectURL(file);
      setUploadedFileUrl(tempUrl);
      setValue("proofUrl", tempUrl);
    }
  };

  const bookingOptions = adPlacements.map((placement) => ({
    value: placement.id.toString(),
    label: `Booking #${placement.id} - ${placement.description || 'Ad Placement'}`,
  }));

  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered>
      <Form onSubmit={uploadProof}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Upload Proof</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={12}>
              <SelectFormInput
                control={control}
                name="bookingId"
                label="Booking ID"
                options={bookingOptions}
                placeholder="Select ad placement booking"
                required={true}
              />
            </Col>

            <Col md={12}>
              <Controller
                control={control}
                name="proofUrl"
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <FileUpload
                    title="Proof File"
                    type="images"
                    required={true}
                    onChange={(file) => {
                      handleFileChange(file);
                      onChange(uploadedFileUrl);
                    }}
                    defaultUrl={value}
                    error={error?.message}
                  />
                )}
              />
              <small className="text-muted">
                Upload screenshot, image, or video proof of the ad placement
              </small>
            </Col>

            <Col md={12}>
              <SelectFormInput
                control={control}
                name="proofType"
                label="Proof Type"
                options={[
                  { value: "Screenshot", label: "Screenshot" },
                  { value: "Video", label: "Video" },
                  { value: "Link", label: "Link" },
                  { value: "Image", label: "Image" },
                ]}
                placeholder="Select proof type"
                required={true}
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading && <Spinner />}
            Upload Proof
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default UploadProofModal;
