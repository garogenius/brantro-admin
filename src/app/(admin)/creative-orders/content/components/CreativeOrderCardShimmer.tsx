"use client";

import { Card, CardBody, Col, Row } from "react-bootstrap";

const CreativeOrderCardShimmer = () => {
    return (
        <Row className="g-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <Col key={i} xs={12} md={6} xl={4}>
                    <Card className="h-100">
                        <div className="bg-light" style={{ height: 120 }} />
                        <CardBody>
                            <div className="placeholder-glow">
                                <span className="placeholder col-6"></span>
                                <span className="placeholder col-4 ms-2"></span>
                                <span className="placeholder col-8 mt-2"></span>
                                <span className="placeholder col-5 mt-2"></span>
                                <div className="mt-3">
                                    <span className="placeholder col-12"></span>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default CreativeOrderCardShimmer;
