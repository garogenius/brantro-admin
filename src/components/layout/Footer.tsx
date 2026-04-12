import { Col, Container, Row } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="footer my-20">
      <Container fluid>
        <Row>
          <Col xs={12} className="text-center">
            © Brantro. Developed by{" "}
            <a
              className="fw-bold "
              href="https://syroltech.com"
              target="_blank"
            >
              Syrol Technologies
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
