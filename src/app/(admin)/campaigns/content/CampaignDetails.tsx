"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge, Card, CardBody, CardFooter, Col, Row } from "react-bootstrap";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import useCampaigns from "@/hooks/useCampaigns";

const CampaignDetails = ({ id }: { id: number }) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const { getCampaignById, deleteCampaign, campaign, fetching, loading } = useCampaigns();

  useEffect(() => {
    getCampaignById(id);
  }, [id, getCampaignById]);

  if (fetching) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!campaign) return <EmptyState title="Campaign" message="Campaign not found" />;

  return (
    <>
      <ConfirmModal
        show={showConfirm}
        title="Delete Campaign?"
        message="Are you sure you want to delete this campaign? This action cannot be undone."
        onConfirm={() => {
          deleteCampaign(id);
          setShowConfirm(false);
        }}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />

      <div className="container">
        <Row>
          <Col lg={4}>
            <Card>
              <CardBody className="text-start">
                <div className="bg-light rounded d-flex align-items-center justify-content-center" style={{ height: 220 }}>
                  <IconifyIcon icon="solar:megaphone-bold-duotone" className="fs-1 text-secondary" />
                </div>

                <div className="mt-3 d-flex gap-2 flex-wrap align-items-center">
                  {campaign.type && <Badge bg="secondary">{campaign.type}</Badge>}
                  {campaign.status && (
                    <Badge bg={campaign.status === "ACTIVE" ? "success" : "secondary"}>{campaign.status}</Badge>
                  )}
                  {campaign.state && (
                    <Badge bg="info" text="dark">{campaign.state}</Badge>
                  )}
                </div>
              </CardBody>

              <CardFooter className="border-top">
                <Row className="g-2">
                  <Col lg={5}>
                    <Link href={`/campaigns/update/${id}`} className="btn btn-primary d-flex align-items-center justify-content-center gap-2 w-100">
                      <IconifyIcon icon="bx:edit" className="fs-18" /> Update
                    </Link>
                  </Col>
                  <Col lg={5}>
                    <button onClick={() => setShowConfirm(true)} className="btn btn-light d-flex align-items-center justify-content-center gap-2 w-100">
                      <IconifyIcon icon="bx:trash" className="fs-18" />
                      Delete
                    </button>
                  </Col>
                  <Col lg={2}>
                    <button type="button" className="btn btn-soft-danger btn-sm d-inline-flex align-items-center justify-content-center fs-20 rounded w-100">
                      <IconifyIcon width={20} height={20} icon="solar:heart-broken" />
                    </button>
                  </Col>
                </Row>
              </CardFooter>
            </Card>
          </Col>

          <Col lg={8}>
            <Card>
              <CardBody>
                <h3 className="fw-bold text-dark">{campaign.title}</h3>

                <div className="text-muted mt-2">
                  <span className="me-3">Objective: {campaign.objective}</span>
                </div>

                <div className="d-flex align-items-center gap-2 mt-2 flex-wrap">
                  <h5 className="mb-0 fw-semibold text-dark">{campaign.rateAmount?.toLocaleString?.() ?? campaign.rateAmount}</h5>
                  <small className="text-muted">/ {campaign.rateUnit?.toString()?.toLowerCase?.()}</small>
                </div>

                <div className="text-muted mt-2">
                  {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                </div>

                <h4 className="text-dark fw-medium mt-3">Description</h4>
                <div className="text-muted" dangerouslySetInnerHTML={{ __html: (campaign.description as any) || "" }} />

                {/* Summary */}
                <div className="mt-4">
                  <h5 className="fw-medium">Summary</h5>
                  <ul className="list-unstyled text-muted mb-0">
                    {typeof campaign.totalBudget !== 'undefined' && campaign.totalBudget !== null && (
                      <li>• Total Budget: {campaign.totalBudget?.toLocaleString?.() ?? campaign.totalBudget}</li>
                    )}
                    {typeof campaign.totalSpent !== 'undefined' && (
                      <li>• Total Spent: {campaign.totalSpent?.toLocaleString?.() ?? campaign.totalSpent}</li>
                    )}
                    {typeof campaign.impressions !== 'undefined' && (
                      <li>• Impressions: {campaign.impressions?.toLocaleString?.() ?? campaign.impressions}</li>
                    )}
                    {typeof campaign.totalBookedSlots !== 'undefined' && (
                      <li>• Booked Slots: {campaign.totalBookedSlots?.toLocaleString?.() ?? campaign.totalBookedSlots}</li>
                    )}
                  </ul>
                </div>

                {/* Linked creatives */}
                {Array.isArray(campaign.creatives) && campaign.creatives.length > 0 && (
                  <div className="mt-4">
                    <h5 className="fw-medium">Creatives</h5>
                    <div className="d-flex flex-wrap gap-2">
                      {campaign.creatives.map((cr: any) => (
                        <Link key={cr.id} href={`/creatives/${cr.id}`} className="badge bg-light text-dark border">
                          {cr.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default CampaignDetails;
