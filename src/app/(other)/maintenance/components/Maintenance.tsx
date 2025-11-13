"use client";
import logoDark from "@/assets/images/logo-dark.png";
import logoLight from "@/assets/images/logo-light.png";
import maintenanceImg from "@/assets/images/maintenance-2.png";
import smallImg from "@/assets/images/signin-bg.png";
import Image from "next/image";
import Link from "next/link";
import { Card, Col, Row } from "react-bootstrap";
import SideAuthImage from "../../auth/SideAuthImage";

const Maintenance = () => {
  return (
    <div className="d-flex flex-column vh-100">
      <div className="d-flex flex-column flex-grow-1">
        <Row className="h-100">
          <Col xxl={7}>
            <Row className="align-items-center justify-content-center h-100 p-3">
              <Col lg={10}>
                <div className="auth-logo mb-3 text-center">
                  <Link href="/dashboard" className="logo-dark">
                    <Image src={logoDark} height={24} alt="logo dark" />
                  </Link>
                  <Link href="/dashboard" className="logo-light">
                    <Image src={logoLight} height={24} alt="logo light" />
                  </Link>
                </div>
                <div className="mx-auto text-center">
                  <Image
                    src={maintenanceImg}
                    alt="maintenance"
                    className="img-fluid my-3"
                    height={700}
                    width={700}
                  />
                </div>
                <h2 className="fw-bold text-center lh-base">
                  We are currently performing maintenance
                </h2>
                <p className="text-muted text-center mt-1 mb-4">
                  We&apos;re making the system more awesome. We&apos;ll be back
                  shortly.
                </p>
                <div className="text-center">
                  <Link href="/dashboard" className="btn btn-primary">
                    Back To Home
                  </Link>
                </div>
              </Col>
            </Row>
          </Col>
          <Col
            xxl={5}
            className="d-none d-xxl-flex position-relative p-0 h-100"
          >
            <SideAuthImage />
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Maintenance;
