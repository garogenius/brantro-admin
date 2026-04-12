"use client";

import { Card, CardBody, CardHeader, Col, Row } from "react-bootstrap";

const AdSlotFormShimmer = () => {
  return (
    <Row className="g-3">
      <Col xl={8} lg={8}>
        {/* Main Details Shimmer */}
        <Card className="border-0 shadow-sm mb-3">
          <CardHeader>
            <div className="placeholder-glow">
              <span className="placeholder col-4 rounded" style={{ height: 24 }} />
            </div>
          </CardHeader>
          <CardBody>
            <Row className="g-3">
              <Col md={12}>
                <div className="placeholder-glow">
                  <span className="placeholder col-3 mb-1 d-block rounded" style={{ height: 14 }} />
                  <span className="placeholder col-12 rounded" style={{ height: 38 }} />
                </div>
              </Col>
              <Col md={6}>
                <div className="placeholder-glow">
                  <span className="placeholder col-4 mb-1 d-block rounded" style={{ height: 14 }} />
                  <span className="placeholder col-12 rounded" style={{ height: 38 }} />
                </div>
              </Col>
              <Col md={6}>
                <div className="placeholder-glow">
                  <span className="placeholder col-4 mb-1 d-block rounded" style={{ height: 14 }} />
                  <span className="placeholder col-12 rounded" style={{ height: 38 }} />
                </div>
              </Col>
              {/* Features/Requirements section */}
              {Array.from({ length: 2 }).map((_, i) => (
                <Col md={12} key={i}>
                  <div className="placeholder-glow">
                    <span className="placeholder col-3 mb-1 d-block rounded" style={{ height: 14 }} />
                    <span className="placeholder col-12 rounded" style={{ height: 38 }} />
                  </div>
                </Col>
              ))}
              {/* Description section */}
              <Col md={12}>
                <div className="placeholder-glow">
                  <span className="placeholder col-2 mb-1 d-block rounded" style={{ height: 14 }} />
                  <span className="placeholder col-12 rounded" style={{ height: 150 }} />
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Col>

      <Col xl={4} lg={4}>
        {/* Settings & Audience Shimmer */}
        <Card className="border-0 shadow-sm mb-3">
          <CardHeader>
            <div className="placeholder-glow">
              <span className="placeholder col-6 rounded" style={{ height: 20 }} />
            </div>
          </CardHeader>
          <CardBody>
            <div className="placeholder-glow d-flex flex-column gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i}>
                  <span className="placeholder col-4 mb-1 d-block rounded" style={{ height: 12 }} />
                  <span className="placeholder col-12 rounded" style={{ height: 38 }} />
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Publish Section Shimmer */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <div className="placeholder-glow">
              <span className="placeholder col-4 rounded" style={{ height: 18 }} />
            </div>
          </CardHeader>
          <CardBody>
            <div className="placeholder-glow d-flex flex-column gap-2">
              <span className="placeholder col-12 rounded" style={{ height: 38 }} />
              <span className="placeholder col-12 rounded" style={{ height: 38 }} />
              <div className="d-flex gap-2 justify-content-end mt-2">
                <span className="placeholder col-4 rounded" style={{ height: 38 }} />
                <span className="placeholder col-5 rounded" style={{ height: 38 }} />
              </div>
            </div>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default AdSlotFormShimmer;
