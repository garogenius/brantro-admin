"use client";

import { Card, CardBody, CardHeader, Col, Row } from "react-bootstrap";

const AdPlacementDetailsShimmer = () => {
  return (
    <Row>
      <Col xl={9} lg={8}>
        <Card className="overflow-hidden">
          <CardBody>
            <div className="bg-light profile-bg rounded-top position-relative mx-n3 mt-n3 placeholder-glow" style={{ height: 120 }}>
              <div className="position-absolute top-100 start-0 translate-middle ms-5 border border-light border-3 rounded-circle overflow-hidden bg-white d-flex align-items-center justify-content-center placeholder" style={{ width: 88, height: 88 }}>
              </div>
            </div>
            <div className="mt-5 placeholder-glow">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div className="d-flex flex-column">
                  <div className="placeholder col-6 mb-2" style={{ height: 24 }}></div>
                  <div className="placeholder col-8 mb-2" style={{ height: 16 }}></div>
                  <div className="placeholder col-3" style={{ height: 20 }}></div>
                </div>
                <div className="ms-auto text-end">
                  <div className="placeholder col-4" style={{ height: 28 }}></div>
                </div>
              </div>

              <Row className="mt-3 gy-2">
                {[1, 2, 3, 4].map((item) => (
                  <Col lg={3} xs={6} key={item}>
                    <div className="d-flex align-items-center gap-2 border-end">
                      <div className="placeholder rounded" style={{ width: 28, height: 28 }}></div>
                      <div>
                        <div className="placeholder col-8 mb-1" style={{ height: 16 }}></div>
                        <div className="placeholder col-6" style={{ height: 14 }}></div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </CardBody>
        </Card>

        {/* Proofs Section Shimmer */}
        <Card className="mt-3">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div className="placeholder col-3" style={{ height: 24 }}></div>
            <div className="placeholder col-2" style={{ height: 32 }}></div>
          </CardHeader>
          <CardBody className="placeholder-glow">
            <div className="table-responsive">
              <table className="table mb-0">
                <thead className="bg-light">
                  <tr>
                    {['ID', 'Type', 'Status', 'Date', 'Actions'].map((header, index) => (
                      <th key={index}>
                        <div className="placeholder col-8" style={{ height: 16 }}></div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((row) => (
                    <tr key={row}>
                      <td><div className="placeholder col-6" style={{ height: 16 }}></div></td>
                      <td><div className="placeholder col-8" style={{ height: 16 }}></div></td>
                      <td><div className="placeholder col-7" style={{ height: 20 }}></div></td>
                      <td><div className="placeholder col-9" style={{ height: 16 }}></div></td>
                      <td>
                        <div className="d-flex gap-2">
                          <div className="placeholder col-4" style={{ height: 28 }}></div>
                          <div className="placeholder col-4" style={{ height: 28 }}></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </Col>

      <Col xl={3} lg={4}>
        {/* Advertiser Information Shimmer */}
        <Card>
          <CardHeader>
            <div className="placeholder col-6" style={{ height: 20 }}></div>
          </CardHeader>
          <CardBody className="placeholder-glow">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="placeholder rounded-circle" style={{ width: 48, height: 48 }}></div>
              <div>
                <div className="placeholder col-8 mb-1" style={{ height: 18 }}></div>
                <div className="placeholder col-6" style={{ height: 16 }}></div>
              </div>
            </div>

            {[1, 2, 3].map((item) => (
              <div key={item} className="d-flex align-items-center gap-2 mb-2">
                <div className="placeholder rounded" style={{ width: 32, height: 32 }}></div>
                <div className="placeholder col-9" style={{ height: 14 }}></div>
              </div>
            ))}
          </CardBody>
        </Card>

        {/* Ad Slot Information Shimmer */}
        <Card className="mt-3">
          <CardHeader>
            <div className="placeholder col-6" style={{ height: 20 }}></div>
          </CardHeader>
          <CardBody className="placeholder-glow">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="d-flex align-items-center gap-2 mb-2">
                <div className="placeholder rounded" style={{ width: 32, height: 32 }}></div>
                <div className="placeholder col-8" style={{ height: 14 }}></div>
              </div>
            ))}
          </CardBody>
        </Card>

        {/* Actions Shimmer */}
        <Card className="mt-3">
          <CardHeader>
            <div className="placeholder col-4" style={{ height: 20 }}></div>
          </CardHeader>
          <CardBody className="placeholder-glow">
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="placeholder rounded" style={{ width: 32, height: 32 }}></div>
              <div className="placeholder col-8" style={{ height: 14 }}></div>
            </div>
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="placeholder rounded" style={{ width: 32, height: 32 }}></div>
              <div className="placeholder col-8" style={{ height: 14 }}></div>
            </div>
            <div className="d-grid gap-2">
              <div className="placeholder col-12" style={{ height: 38 }}></div>
              <div className="placeholder col-12" style={{ height: 38 }}></div>
            </div>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default AdPlacementDetailsShimmer;