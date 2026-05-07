"use client";

import React from "react";
import { Modal, Button, Row, Col, Badge } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { getStatusBadge } from "@/utils/other";
import { AdSlotModel } from "@/types/ad-slot.model";
import { currency } from "@/context/constants";
import { formatUrl } from "@/types/utils";

interface AdSlotDetailsModalProps {
  show: boolean;
  slot: AdSlotModel | null;
  onHide: () => void;
}

const AdSlotDetailsModal: React.FC<AdSlotDetailsModalProps> = ({
  show,
  slot,
  onHide,
}) => {
  if (!slot) return null;


  const getPartnerTypeBadge = () => {
    switch (slot.partnerType) {
      case 'INFLUENCER':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Influencer</Badge>;
      case 'BRAND':
        return <Badge bg="info">Brand</Badge>;
      case 'AGENCY':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Agency</Badge>;
      default:
        return <Badge bg="secondary">{slot.partnerType}</Badge>;
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="fs-5">Ad Slot Details</Modal.Title>
      </Modal.Header>

      <Modal.Body>

        <div className="mb-4">
          <h4 className="fw-bold text-dark">{slot.title}</h4>
          {slot.features && slot.features.length > 0 && (
            <div className="d-flex flex-wrap gap-1 mt-2">
              {slot.features.map((feature, index) => (
                <Badge key={index} bg="soft-info" text="info" className="fw-normal">
                  {feature}
                </Badge>
              ))}
            </div>
          )}
          {slot.description && (
            <p className="text-muted mt-3 mb-0">{slot.description}</p>
          )}
        </div>

        <Row className="g-4">
          {/* Basic Information */}
          <Col md={12}>
            <div className="border rounded p-3 bg-light-subtle">
              <h6 className="mb-3 text-primary">
                <IconifyIcon icon="solar:info-circle-bold-duotone" className="me-2" />
                Basic Information
              </h6>
              <Row className="g-2">
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:monitor-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Platforms</small>
                      <span className="fw-medium">
                        {Array.isArray(slot.platforms) ? slot.platforms.join(', ') : slot.platforms}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:document-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Content Types</small>
                      <span className="fw-medium">
                        {Array.isArray(slot.contentTypes) ? slot.contentTypes.join(', ') : slot.contentTypes}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Partner Type</small>
                      <span className="fw-medium">{getPartnerTypeBadge()}</span>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Time Window</small>
                      <span className="fw-medium">{slot.timeWindow}</span>
                    </div>
                  </div>
                </Col>
                {slot.adFormat && (
                  <Col sm={6}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:tag-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <div>
                        <small className="text-muted d-block">Ad Format</small>
                        <span className="fw-medium">{slot.adFormat.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')}</span>
                      </div>
                    </div>
                  </Col>
                )}
              </Row>
            </div>
          </Col>

          {/* Pricing & Duration */}
          <Col md={12}>
            <div className="border rounded p-3 bg-light-subtle">
              <h6 className="mb-3 text-success">
                <IconifyIcon icon="solar:dollar-minimalistic-bold-duotone" className="me-2" />
                Pricing & Duration
              </h6>
              <Row className="g-2">
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:dollar-minimalistic-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Price</small>
                      <span className="fw-semibold fs-5 text-success">
                        {currency}{Number(slot.price).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Duration</small>
                      <span className="fw-medium">{slot.duration}</span>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:refresh-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Max Revisions</small>
                      <span className="fw-medium">{slot.maxRevisions}</span>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:check-circle-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Status</small>
                      <span className="fw-medium">{getStatusBadge(slot.status)}</span>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* Audience & Coverage */}
          <Col md={12}>
            <div className="border rounded p-3 bg-light-subtle">
              <h6 className="mb-3 text-info">
                <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="me-2" />
                Audience & Coverage
              </h6>
              <Row className="g-2">
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Audience Size</small>
                      <span className="fw-medium">{slot.audienceSize}</span>
                    </div>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Coverage Area</small>
                      <span className="fw-medium">{slot.coverageArea}</span>
                    </div>
                  </div>
                </Col>
                {slot.playbackMode && (
                  <Col sm={6}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:play-circle-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <div>
                        <small className="text-muted d-block">Playback Mode</small>
                        <span className="fw-medium">{slot.playbackMode}</span>
                      </div>
                    </div>
                  </Col>
                )}
                <Col sm={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:check-circle-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <small className="text-muted d-block">Active Status</small>
                      <Badge bg={slot.isActive ? "success" : "secondary"}>
                        {slot.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>

          {/* Content Requirements */}
          {slot.contentRequirements && slot.contentRequirements.length > 0 && (
            <Col md={12}>
              <div className="border rounded p-3 bg-light-subtle">
                <h6 className="mb-3 text-danger">
                  <IconifyIcon icon="solar:checklist-minimalistic-bold-duotone" className="me-2" />
                  Content Requirements
                </h6>
                <ul className="mb-0 ps-3">
                  {slot.contentRequirements.map((req, index) => (
                    <li key={index} className="text-dark fw-medium mb-1">
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </Col>
          )}

          {/* Owner Information */}
          {slot.user && (
            <Col md={12}>
              <div className="border rounded p-3 bg-light-subtle">
                <h6 className="mb-3 text-warning">
                  <IconifyIcon icon="solar:user-bold-duotone" className="me-2" />
                  Owner Information
                </h6>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="position-relative">
                    {slot.user.avatarUrl ? (
                      <Image
                        src={slot.user.avatarUrl}
                        alt={slot.user.name}
                        width={48}
                        height={48}
                        className="rounded-circle"
                      />
                    ) : (
                      <div className="avatar-md bg-light d-flex align-items-center justify-content-center rounded-circle">
                        <IconifyIcon icon="solar:user-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                    )}
                    {slot.user.isVerified && (
                      <div className="position-absolute bottom-0 end-0">
                        <IconifyIcon icon="bxs:badge-check" className="text-success fs-16" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h6 className="mb-1">{slot.user.name}</h6>
                    <Badge bg={slot.user.status === 'ACTIVE' ? 'success' : 'secondary'}>
                      {slot.user.status}
                    </Badge>
                  </div>
                </div>

                <Row className="g-2">
                  <Col sm={6}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:letter-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <div>
                        <small className="text-muted d-block">Email</small>
                        <span className="fw-medium small">{slot.user.emailAddress}</span>
                      </div>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:phone-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <div>
                        <small className="text-muted d-block">Phone</small>
                        <span className="fw-medium small">{slot.user.phoneNumber}</span>
                      </div>
                    </div>
                  </Col>
                  <Col sm={12}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <div>
                        <small className="text-muted d-block">Location</small>
                        <span className="fw-medium small">
                          {[slot.user.city, slot.user.state, slot.user.country]
                            .filter(Boolean)
                            .join(', ')}
                        </span>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          )}

        </Row>
      </Modal.Body>

      <Modal.Footer className="justify-content-between">
        <Button variant="light" onClick={onHide}>
          Close
        </Button>
        <div className="d-flex gap-2">
          <Link 
            href={`/ad-placements?adSlotId=${slot.id}&slotName=${encodeURIComponent(slot.title)}`}
            className="btn btn-soft-info"
            onClick={onHide}
          >
            <IconifyIcon icon="solar:clipboard-list-bold-duotone" className="me-1" />
            View Orders
          </Link>
          {slot.user && (
            <Link href={`/user/details?id=${slot.user.id}`} className="btn btn-primary">
              <IconifyIcon icon="bx:user" className="me-1" />
              View Owner Profile
            </Link>
          )}
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default AdSlotDetailsModal;