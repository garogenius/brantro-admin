"use client";

import React from "react";
import { Card, CardBody, Col, Row } from "react-bootstrap";

const MessageShimmer: React.FC = () => {
  return (
    <Row className="g-2">
      {Array.from({ length: 6 }).map((_, idx) => (
        <Col key={idx} xs={12} md={6} lg={4}>
          <Card className="border-0 shadow-sm h-100">
            <CardBody>
              <div className="d-flex justify-content-between align-items-start mb-3 placeholder-glow">
                <span className="placeholder col-8 rounded-2" />
                <span className="placeholder col-2 rounded-pill" />
              </div>
              <div className="placeholder-glow mb-3">
                <span className="placeholder col-12 rounded-2 mb-2" />
                <span className="placeholder col-10 rounded-2" />
              </div>
              <div className="placeholder-glow">
                <span className="placeholder col-3 rounded-pill" />
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default MessageShimmer;
