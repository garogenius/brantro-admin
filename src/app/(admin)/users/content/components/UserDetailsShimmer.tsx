"use client";

import { Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Row } from 'react-bootstrap'

const UserDetailsShimmer = () => {
  return (
    <Row>
      <Col xl={9} lg={8}>
        <Card className="overflow-hidden">
          <CardBody>
            <div className="bg-light profile-bg rounded-top position-relative mx-n3 mt-n3 placeholder-glow" style={{ height: 90 }}>
              <span className="position-absolute top-100 start-0 translate-middle ms-5 border border-light border-3 rounded-circle placeholder" style={{ width: 88, height: 88 }} />
            </div>
            <div className="mt-5 d-flex flex-wrap align-items-center justify-content-between gap-2 placeholder-glow">
              <div className="w-50">
                <div className="placeholder col-7 mb-2" />
                <div className="placeholder col-5 mb-1" />
                <div className="placeholder col-3" />
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="placeholder col-4" style={{ height: 38 }} />
                <span className="placeholder col-4" style={{ height: 38 }} />
              </div>
            </div>

            <Row className="mt-3 gy-2 placeholder-glow">
              <Col lg={3} xs={6}>
                <div className="d-flex align-items-center gap-2 border-end">
                  <span className="placeholder rounded" style={{ width: 28, height: 28 }} />
                  <div className="w-100">
                    <div className="placeholder col-6 mb-1" />
                    <div className="placeholder col-5" />
                  </div>
                </div>
              </Col>
              <Col lg={3} xs={6}>
                <div className="d-flex align-items-center gap-2">
                  <span className="placeholder rounded" style={{ width: 28, height: 28 }} />
                  <div className="w-100">
                    <div className="placeholder col-6 mb-1" />
                    <div className="placeholder col-5" />
                  </div>
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>

        <Card className="mt-3">
          <CardHeader>
            <CardTitle as={'h4'}>
              <span className="placeholder col-4" />
            </CardTitle>
          </CardHeader>
          <CardBody className="placeholder-glow">
            <Row className="gy-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <Col md={6} key={i}>
                  <div className="border rounded p-2">
                    <div className="placeholder col-6 mb-1" />
                    <div className="placeholder col-8" />
                  </div>
                </Col>
              ))}
            </Row>
          </CardBody>
        </Card>
      </Col>

      <Col xl={3} lg={4}>
        <Card>
          <CardHeader>
            <CardTitle as={'h4'}>
              <span className="placeholder col-6" />
            </CardTitle>
          </CardHeader>
          <CardBody className="placeholder-glow">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="placeholder rounded" style={{ width: 32, height: 32 }} />
              <span className="placeholder col-7" />
            </div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="placeholder rounded" style={{ width: 32, height: 32 }} />
              <span className="placeholder col-6" />
            </div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="placeholder rounded" style={{ width: 32, height: 32 }} />
              <span className="placeholder col-8" />
            </div>
            <div className="d-flex align-items-center gap-2">
              <span className="placeholder rounded" style={{ width: 32, height: 32 }} />
              <span className="placeholder col-5" />
            </div>
          </CardBody>
          <CardFooter className="d-grid gap-2 placeholder-glow">
            <span className="placeholder col-12" style={{ height: 38 }} />
            <span className="placeholder col-12" style={{ height: 38 }} />
          </CardFooter>
        </Card>
      </Col>
    </Row>
  )
}

export default UserDetailsShimmer
