"use client";

import React, { useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import useAdSlots from "@/hooks/useAdSlots";
import { AdSlotModel } from "@/types/ad-slot.model";

interface UpdateAdSlotModalProps {
  show: boolean;
  slot: AdSlotModel | null;
  onHide: () => void;
}

const UpdateAdSlotModal: React.FC<UpdateAdSlotModalProps> = ({
  show,
  slot,
  onHide,
}) => {
  const { control, updateAdSlot, loading, success, setValue, reset, getValues } = useAdSlots();

  useEffect(() => {
    if (slot && show) {
      setValue("partnerType", slot.partnerType || "");
      setValue("platform", slot.platform || "");
      setValue("contentType", slot.contentType || "");
      setValue("price", Number(slot.price) || 0);
      setValue("duration", slot.duration || "");
      setValue("maxRevisions", slot.maxRevisions || 0);
      setValue("coverageArea", slot.coverageArea || "");
      setValue("audienceSize", slot.audienceSize || "");
      setValue("timeWindow", slot.timeWindow || "");
    }
  }, [slot, show, setValue]);

  useEffect(() => {
    if (success && show) {
      reset();
      onHide();
    }
  }, [success, show, onHide, reset]);

  const handleHide = () => {
    if (!loading) {
      reset();
      onHide();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slot) return;
    
    const values = getValues();
    await updateAdSlot(slot.id, values);
  };

  if (!slot) return null;

  return (
    <Modal show={show} onHide={handleHide} centered size="lg">
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Update Ad Slot</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <SelectFormInput
                control={control}
                name="partnerType"
                label="Partner Type"
                options={[
                  { value: "INFLUENCER", label: "Influencer" },
                  { value: "ADVERTISER", label: "Advertiser" },
                ]}
                placeholder="Select partner type"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control}
                name="platform"
                label="Platform"
                options={[
                  { value: "Instagram", label: "Instagram" },
                  { value: "Facebook", label: "Facebook" },
                  { value: "Twitter", label: "Twitter" },
                  { value: "TikTok", label: "TikTok" },
                  { value: "YouTube", label: "YouTube" },
                  { value: "LinkedIn", label: "LinkedIn" },
                ]}
                placeholder="Select platform"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control}
                name="contentType"
                label="Content Type"
                options={[
                  { value: "Post", label: "Post" },
                  { value: "Story", label: "Story" },
                  { value: "Reel", label: "Reel" },
                  { value: "Video", label: "Video" },
                  { value: "Carousel", label: "Carousel" },
                  { value: "Live", label: "Live Stream" },
                  { value: "Short", label: "Short Video" },
                ]}
                placeholder="Select content type"
                required={true}
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control}
                name="price"
                type="number"
                label="Price (NGN)"
                placeholder="e.g. 50000"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control}
                name="duration"
                label="Duration"
                options={[
                  { value: "24hrs", label: "24 Hours" },
                  { value: "48hrs", label: "48 Hours" },
                  { value: "3days", label: "3 Days" },
                  { value: "7days", label: "7 Days" },
                  { value: "14days", label: "14 Days" },
                  { value: "30days", label: "30 Days" },
                ]}
                placeholder="Select duration"
                required={true}
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control}
                name="maxRevisions"
                type="number"
                label="Max Revisions"
                placeholder="e.g. 1"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control}
                name="coverageArea"
                label="Coverage Area"
                options={[
                  { value: "Nationwide", label: "Nationwide" },
                  { value: "Regional", label: "Regional" },
                  { value: "State", label: "State" },
                  { value: "City", label: "City" },
                  { value: "Local", label: "Local" },
                  { value: "International", label: "International" },
                ]}
                placeholder="Select coverage area"
                required={true}
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control}
                name="audienceSize"
                label="Audience Size"
                placeholder="e.g. 200k followers"
                required={true}
              />
            </Col>

            <Col md={12}>
              <SelectFormInput
                control={control}
                name="timeWindow"
                label="Time Window"
                options={[
                  { value: "Anytime", label: "Anytime" },
                  { value: "Peak hours", label: "Peak Hours (6PM - 10PM)" },
                  { value: "Morning", label: "Morning (6AM - 12PM)" },
                  { value: "Afternoon", label: "Afternoon (12PM - 6PM)" },
                  { value: "Evening", label: "Evening (6PM - 12AM)" },
                  { value: "Night", label: "Night (12AM - 6AM)" },
                ]}
                placeholder="Select time window"
                required={true}
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={handleHide} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading && <Spinner />}
            Update Slot
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default UpdateAdSlotModal;

