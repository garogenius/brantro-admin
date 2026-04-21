// src/app/(dashboard)/categories/components/CategoryCardShimmer.tsx
"use client";

import React from "react";
import { Card, CardBody, Col, Row } from "react-bootstrap";

const CategoryCardShimmer: React.FC = () => {
  return (
    <Row className="g-2">
      {Array.from({ length: 6 }).map((_, idx) => (
        <Col key={idx} xs={12} md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100">
            <CardBody>
              {/* Header (name + badge/actions area) */}
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="placeholder-glow w-75">
                  <span className="placeholder col-8 rounded-2 mb-2" />
                  <span className="placeholder col-6 rounded-2" />
                </div>
                <div className="placeholder-glow">
                  <span
                    className="placeholder rounded-circle"
                    style={{ width: 32, height: 32 }}
                  />
                </div>
              </div>

              {/* Description */}
              <div className="placeholder-glow mb-3">
                <span className="placeholder col-12 rounded-2 mb-2" />
                <span className="placeholder col-10 rounded-2 mb-2" />
                <span className="placeholder col-8 rounded-2" />
              </div>

              {/* Footer (meta + actions area) */}
              <div className="d-flex justify-content-between align-items-center placeholder-glow">
                <span className="placeholder col-4 rounded-pill" />
                <span className="placeholder col-3 rounded-pill" />
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default CategoryCardShimmer;
