"use client";

import React from "react";
import { Card, CardBody, Col, Row } from "react-bootstrap";

const TemplateCardShimmer: React.FC = () => {
  return (
    <Row className="g-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <Col key={idx} xs={12} md={6} xl={4}>
          <Card className="border-0 shadow-sm position-relative">
            {/* THUMBNAIL */}
            <div
              className="placeholder-glow w-100"
              style={{
                height: 220,
                background: "#e9ecef",
              }}
            >
              <span
                className="placeholder rounded w-100 h-100 d-block"
                style={{ height: "220px" }}
              />
            </div>

            <CardBody className="bg-light-subtle rounded-bottom">
              {/* TITLE */}
              <div className="placeholder-glow mb-2">
                <span className="placeholder col-8 rounded-2 mb-1" />
              </div>

              {/* RATINGS */}
              <div className="d-flex gap-1 mb-3 placeholder-glow">
                {Array.from({ length: 5 }).map((__, starIdx) => (
                  <span
                    key={starIdx}
                    className="placeholder rounded-circle"
                    style={{ width: 20, height: 20 }}
                  />
                ))}
              </div>

              {/* PRICE */}
              <div className="placeholder-glow mb-3">
                <span className="placeholder col-4 rounded-2 me-2" />
                <span className="placeholder col-2 rounded-2" />
              </div>

              {/* FOOTER BUTTONS */}
              <div className="d-flex gap-2 placeholder-glow">
                {/* Dropdown */}
                <span
                  className="placeholder rounded"
                  style={{ width: 40, height: 38 }}
                />

                {/* Update button */}
                <span
                  className="placeholder rounded w-100"
                  style={{ height: 38 }}
                />
              </div>
            </CardBody>

            {/* HEART BUTTON */}
            <span className="position-absolute top-0 end-0 p-3">
              <span
                className="placeholder rounded-circle"
                style={{ width: 36, height: 36 }}
              />
            </span>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default TemplateCardShimmer;
