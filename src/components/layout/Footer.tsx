import { Col, Container, Row } from "react-bootstrap";
import IconifyIcon from "../wrappers/IconifyIcon";

const Footer = () => {
  return (
    <footer className="footer">
      <Container fluid>
        <Row>
          <Col xs={12} className="text-center">
            © Screensy. Developed by{" "}
            <a
              className="fw-bold footer-text"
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
