"use client";

import { Card, CardBody, CardHeader, Col, Row } from "react-bootstrap";

const AdSlotFormShimmer = () => {
  return (
    <Row className="g-3">
      <Col xl={8} lg={8}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader>
            <div className="placeholder-glow">
              <span className="placeholder col-4 rounded" style={{ height: 24 }} />
            </div>
          </CardHeader>
          <CardBody>
            <Row className="g-3">
              {/* Full-width row */}
              <Col md={12}>
                <div className="placeholder-glow">
                  <span className="placeholder col-3 mb-1 d-block rounded" style={{ height: 14 }} />
                  <span className="placeholder col-12 rounded" style={{ height: 38 }} />
                </div>
              </Col>
              {/* Two column rows */}
              {Array.from({ length: 8 }).map((_, i) => (
                <Col md={6} key={i}>
                  <div className="placeholder-glow">
                    <span className="placeholder col-4 mb-1 d-block rounded" style={{ height: 14 }} />
                    <span className="placeholder col-12 rounded" style={{ height: 38 }} />
                  </div>
                </Col>
              ))}
            </Row>
          </CardBody>
        </Card>
      </Col>

      <Col xl={4} lg={4}>
        <Card className="border-0 shadow-sm">
          <CardBody>
            <div className="placeholder-glow d-flex flex-column gap-3">
              <span className="placeholder col-12 rounded" style={{ height: 180 }} />
              <span className="placeholder col-12 rounded" style={{ height: 38 }} />
              <span className="placeholder col-6 rounded" style={{ height: 38 }} />
            </div>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default AdSlotFormShimmer;
