"use client";

import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Row } from "react-bootstrap";

const LocationFormShimmer = () => {
  return (
    <form>
      <Row>
        <Col xl={7} lg={8}>
          <Card className="border-0 shadow-sm mb-0">
            <CardHeader>
              <CardTitle as="h4" className="mb-0 placeholder-glow">
                <span className="placeholder col-4" />
              </CardTitle>
            </CardHeader>
            <CardBody className="placeholder-glow">
              <Row className="g-2">
                <Col md={12}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={12}>
                  <div className="placeholder col-12" style={{ height: 140 }} />
                </Col>
                <Col md={12}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
                <Col md={6}>
                  <div className="placeholder col-12" style={{ height: 40 }} />
                </Col>
              </Row>
            </CardBody>
            <CardFooter className="bg-light-subtle d-flex gap-2 justify-content-end placeholder-glow">
              <span className="placeholder col-2" style={{ height: 38 }} />
              <span className="placeholder col-3" style={{ height: 38 }} />
            </CardFooter>
          </Card>
        </Col>

        <Col xl={5} lg={6}>
          <Card>
            <CardBody className="placeholder-glow">
              <div className="border rounded-4 overflow-hidden bg-light-subtle position-relative" style={{ height: 200 }} />
              <div className="mt-4">
                <Row className="g-2">
                  <Col md={12}>
                    <div className="placeholder col-12" style={{ height: 40 }} />
                  </Col>
                  <Col md={6}>
                    <div className="placeholder col-12" style={{ height: 40 }} />
                  </Col>
                  <Col md={6}>
                    <div className="placeholder col-12" style={{ height: 40 }} />
                  </Col>
                </Row>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-light-subtle mt-3">
            <CardHeader className="border-0 placeholder-glow">
              <CardTitle as="h5" className="mb-0">
                <span className="placeholder col-3" />
              </CardTitle>
            </CardHeader>
            <CardBody className="placeholder-glow">
              <ul className="mb-0">
                <li><span className="placeholder col-8" /></li>
                <li><span className="placeholder col-7" /></li>
                <li><span className="placeholder col-6" /></li>
              </ul>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default LocationFormShimmer;
