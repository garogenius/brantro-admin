import { Card, Col, Row } from "react-bootstrap";

const LocationCardShimmer = () => {
  return (
    <Row className="g-2">
      {Array.from({ length: 9 }).map((_, i) => (
        <Col md={6} xl={4} key={i}>
          <Card className="placeholder-glow" style={{ minHeight: 320 }}>
            <div className="placeholder w-100" style={{ height: 200 }} />
            <div className="p-3">
              <div className="placeholder col-8 mb-2" />
              <div className="placeholder col-6" />
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default LocationCardShimmer;
