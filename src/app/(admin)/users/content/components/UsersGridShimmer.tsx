"use client";

import { Col, Row, Card, CardBody, CardFooter } from 'react-bootstrap'

const UsersGridShimmer = () => {
  return (
    <div className="mt-2">
      <Row className="g-2">
        {Array.from({ length: 8 }).map((_, idx) => (
          <Col key={idx} md={6} xl={3}>
            <Card className="h-100 shadow-sm border-0">
              <CardBody>
                <div className="position-relative bg-light p-3 rounded text-center placeholder-glow">
                  <span className="placeholder rounded-circle" style={{ width: 96, height: 96, display: 'inline-block' }} />
                </div>

                <div className="d-flex flex-wrap justify-content-between my-3 placeholder-glow">
                  <div className="w-75">
                    <div className="placeholder col-8 mb-2" />
                    <div className="placeholder col-6" />
                  </div>
                  <div className="w-25 text-end">
                    <div className="placeholder col-6 ms-auto" />
                  </div>
                </div>

                <div className="placeholder-glow">
                  <div className="placeholder col-10 mb-2" />
                  <div className="placeholder col-8 mb-2" />
                  <div className="placeholder col-6" />
                </div>
              </CardBody>
              <CardFooter className="border-top placeholder-glow hstack gap-1">
                <span className="placeholder col-6" style={{ height: 38 }} />
                <span className="placeholder col-4" style={{ height: 38 }} />
                <span className="placeholder rounded-circle" style={{ width: 38, height: 38 }} />
              </CardFooter>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default UsersGridShimmer
