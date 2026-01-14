"use client";

import { Card, CardBody, CardHeader, Col, Row } from "react-bootstrap";

const ServiceOrderDetailsShimmer = () => {
  return (
    <Row>
      <Col xl={9} lg={8}>
        <Card className="border-0 shadow-sm mb-3">
          <CardHeader className="bg-light-subtle">
            <div className="placeholder-glow">
              <span className="placeholder col-4"></span>
            </div>
          </CardHeader>
          <CardBody>
            <div className="placeholder-glow">
              <span className="placeholder col-3"></span>
              <span className="placeholder col-4 ms-2"></span>
              <span className="placeholder col-5 mt-2"></span>
              <span className="placeholder col-6 mt-2"></span>
            </div>
          </CardBody>
        </Card>
      </Col>
      <Col xl={3} lg={4}>
        <Card className="border-0 shadow-sm mb-3">
          <CardHeader className="bg-light-subtle">
            <div className="placeholder-glow">
              <span className="placeholder col-3"></span>
            </div>
          </CardHeader>
          <CardBody>
            <div className="placeholder-glow">
              <span className="placeholder col-12 mb-2"></span>
              <span className="placeholder col-12"></span>
            </div>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default ServiceOrderDetailsShimmer;














