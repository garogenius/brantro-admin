"use client";

import React from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import useAdPlacements from "@/hooks/useAdPlacements";

interface CreateAdPlacementModalProps {
  show: boolean;
  onHide: () => void;
}

const CreateAdPlacementModal: React.FC<CreateAdPlacementModalProps> = ({
  show,
  onHide,
}) => {
  const { control, addAdPlacement, loading } = useAdPlacements();

  return (
    <Modal show={show} onHide={loading ? undefined : onHide} centered size="lg">
      <Form onSubmit={addAdPlacement}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Create Ad Placement</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <TextFormInput
                control={control}
                name="adSlotId"
                type="number"
                label="Ad Slot ID"
                placeholder="e.g. 1"
                required={true}
              />
            </Col>
            <Col md={6}>
              <TextFormInput
                control={control}
                name="partnerId"
                type="number"
                label="Partner ID"
                placeholder="e.g. 12"
                required={true}
              />
            </Col>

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
              <TextFormInput
                control={control}
                name="scheduledDate"
                type="date"
                label="Scheduled Date"
                required={true}
              />
            </Col>

            <Col md={12}>
              <TextFormInput
                control={control}
                name="amount"
                type="number"
                label="Amount (NGN)"
                placeholder="e.g. 50000"
                required={true}
              />
            </Col>

            <Col xs={12}>
              <TextAreaFormInput
                control={control}
                name="description"
                label="Description"
                rows={3}
                placeholder="Describe the ad placement"
                required={false}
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
            Create Placement
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CreateAdPlacementModal;
