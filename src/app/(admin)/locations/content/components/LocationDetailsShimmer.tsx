"use client";

import { Card, CardBody, CardFooter, CardHeader, CardTitle, CarouselItem, Col, Row } from "react-bootstrap";

const LocationDetailsShimmer = () => {
  return (
    <Row className="g-3">
      <Col md={5} lg={4}>
        <Card>
          <CardBody className="placeholder-glow">
            <div className="ratio ratio-4x3 rounded overflow-hidden bg-light placeholder" />
            <div className="mt-3">
              <div className="ratio ratio-16x9 rounded overflow-hidden bg-light d-lg-none placeholder" />
              <div className="ratio ratio-4x3 rounded overflow-hidden bg-light d-none d-lg-block placeholder" />
            </div>
          </CardBody>
          <CardFooter className="border-top placeholder-glow">
            <Row className="g-2">
              <Col lg={5}>
                <span className="placeholder col-12" style={{ height: 38 }} />
              </Col>
              <Col lg={5}>
                <span className="placeholder col-12" style={{ height: 38 }} />
              </Col>
              <Col lg={2}>
                <span className="placeholder col-12" style={{ height: 30 }} />
              </Col>
            </Row>
          </CardFooter>
        </Card>
      </Col>

      <Col md={7} lg={8}>
        <Card>
          <CardBody className="placeholder-glow">
            <div className="d-flex justify-content-end">
              <span className="placeholder col-2" style={{ height: 24 }} />
            </div>

            <div className="mt-2">
              <div className="placeholder col-6 mb-2" />
              <div className="placeholder col-8 mb-2" />
              <div className="placeholder col-4" />
            </div>

            <div className="mt-3">
              <div className="placeholder col-3 mb-2" />
              <div className="placeholder col-2" style={{ height: 36 }} />
            </div>

            <div className="mt-4">
              <div className="placeholder col-2 mb-2" />
              <div className="placeholder col-10" style={{ height: 56 }} />
            </div>

            <div className="mt-4">
              <div className="placeholder col-2 mb-2" />
              <div className="placeholder col-8" />
            </div>

            <Row className="mt-3 g-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Col md={6} key={i}>
                  <div className="text-muted placeholder-glow">
                    <div className="placeholder col-5 mb-2" />
                    <div className="placeholder col-7" />
                  </div>
                </Col>
              ))}
            </Row>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default LocationDetailsShimmer;
