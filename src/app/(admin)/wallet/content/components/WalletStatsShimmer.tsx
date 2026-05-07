"use client";

import { Card, CardBody, Col, Row } from 'react-bootstrap'

interface WalletStatsShimmerProps {
    count?: number;
    lg?: number;
}

const WalletStatsShimmer = ({ count = 4, lg = 3 }: WalletStatsShimmerProps) => {
    return (
        <Row className="mb-4 g-2">
            {Array.from({ length: count }).map((_, idx) => (
                <Col key={idx} md={6} lg={lg}>
                    <Card className="border-0 shadow-sm overflow-hidden">
                        <CardBody className="position-relative placeholder-glow">
                            <div className="d-flex align-items-center justify-content-between">
                                <div className="flex-grow-1">
                                    <div className="placeholder col-6 mb-2" style={{ height: 12 }}></div>
                                    <div className="placeholder col-8" style={{ height: 24 }}></div>
                                </div>
                                <div className="avatar-md bg-light rounded placeholder" style={{ width: 48, height: 48 }}></div>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default WalletStatsShimmer;
