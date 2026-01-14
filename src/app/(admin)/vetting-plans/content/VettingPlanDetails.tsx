"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Badge } from "react-bootstrap";
import useVettingPlans from "@/hooks/useVettingPlans";
import EmptyState from "@/components/EmptyState";
import Spinner from "@/components/Spinner";
import { formatCurrency } from "@/types/utils";
import { VettingPlanModel } from "@/types/vetting-plan.model";

const VettingPlanDetails = () => {
  const params = useParams<{ id: string }>();
  const { getVettingPlanById, vettingPlan, fetching } = useVettingPlans();

  useEffect(() => {
    if (!params?.id) return;
    const id = Number(params.id);
    if (Number.isNaN(id)) return;
    getVettingPlanById(id);
  }, [params?.id, getVettingPlanById]);

  if (fetching && !vettingPlan) {
    return (
      <Card>
        <CardBody className="text-center py-5">
          <Spinner />
        </CardBody>
      </Card>
    );
  }

  if (!vettingPlan) {
    return <EmptyState title="Vetting Plan" message="Vetting plan not found" />;
  }

  const formatDate = (value?: string) =>
    value ? new Date(value).toLocaleDateString() : "-";

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle as="h4">Vetting Plan Details</CardTitle>
      </CardHeader>
      <CardBody>
        <Row className="g-3">
          <Col md={6}>
            <div>
              <p className="text-muted small mb-1">Title</p>
              <p className="fw-semibold mb-0">{vettingPlan.title}</p>
            </div>
          </Col>
          <Col md={6}>
            <div>
              <p className="text-muted small mb-1">Price</p>
              <p className="fw-semibold text-primary mb-0">{formatCurrency(Number(vettingPlan.price))}</p>
            </div>
          </Col>
          <Col md={6}>
            <div>
              <p className="text-muted small mb-1">Duration</p>
              <p className="fw-semibold mb-0">{vettingPlan.durationHours} hrs</p>
            </div>
          </Col>
          <Col md={6}>
            <div>
              <p className="text-muted small mb-1">Created</p>
              <p className="fw-semibold mb-0">{formatDate(vettingPlan.createdAt)}</p>
            </div>
          </Col>
          <Col md={6}>
            <div>
              <p className="text-muted small mb-1">Updated</p>
              <p className="fw-semibold mb-0">{formatDate(vettingPlan.updatedAt)}</p>
            </div>
          </Col>
          <Col md={6}>
            <div>
              <p className="text-muted small mb-1">Duration (Days)</p>
              <Badge bg="secondary">{vettingPlan.durationDays ?? Math.round(vettingPlan.durationHours / 24)}d</Badge>
            </div>
          </Col>
          <Col xs={12}>
            <div className="mb-3">
              <p className="text-muted small mb-1">Description</p>
              <p className="fw-medium mb-0">{vettingPlan.description}</p>
            </div>
          </Col>
          {vettingPlan.note && (
            <Col xs={12}>
              <div>
                <p className="text-muted small mb-1">Note</p>
                <p className="fw-medium mb-0">{vettingPlan.note}</p>
              </div>
            </Col>
          )}
        </Row>
      </CardBody>
    </Card>
  );
};

export default VettingPlanDetails;




