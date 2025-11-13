"use client";
import logoDark from "@/assets/images/logo-dark.png";
import logoLight from "@/assets/images/logo-light.png";
import smallImg from "@/assets/images/signin-bg2.png";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Image from "next/image";
import LoginFrom from "./LoginFrom";
import { Card, Col, Row } from "react-bootstrap";
import Link from "next/link";
import { useEffect, useState } from "react";

const SignIn = () => {
  const textList = [
    "Run Your Digital Screen Ads Effortlessly",
    "Advertise on Premium Screens with One Click",
    "Grow Your Brand with Intelligent Screen Advertising",
    "Your Screens. Your Ads. Fully Connected.",
    "Control Campaigns Across Multiple Screens in Real Time",
    "Seamless Advertising Across the City",
    "Where Brands Meet Digital Screens",
    "The Future of Outdoor Advertising Starts Here",
    "Launch, Track, and Optimize Your Screen Ads",
    "Monetize Your Screens with Zero Stress",
    "Your Central Hub for Smart DOOH Campaigns",
  ];

  const [currentText, setCurrentText] = useState(textList[0]);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setFade(false); // start fade out

      setTimeout(() => {
        index = (index + 1) % textList.length;
        setCurrentText(textList[index]);
        setFade(true); // fade in
      }, 500); // wait for fade out to complete
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="d-flex flex-column vh-100">
      <div className="d-flex flex-column flex-grow-1">
        <Row className="h-100">
          <Col xxl={7}>
            <Row className="justify-content-center h-100 p-3">
              <Col lg={6} className="py-lg-5">
                <div className="d-flex flex-column h-100 justify-content-center">
                  <div className="auth-logo mb-4">
                    <Link href="/dashboard" className="logo-dark">
                      <Image src={logoDark} height={24} alt="logo dark" />
                    </Link>
                    <Link href="/dashboard" className="logo-light">
                      <Image src={logoLight} height={24} alt="logo light" />
                    </Link>
                  </div>
                  <h2 className="fw-bold fs-24">Sign In</h2>
                  <p className="text-muted mt-1 mb-4">
                    Enter your email address and password to access admin panel.
                  </p>
                  <div className="mb-5">
                    <LoginFrom />
                    <p className="mt-3 fw-semibold no-span">OR sign with</p>
                    <div className="d-grid gap-2">
                      <Link href="" className="btn btn-soft-dark">
                        <IconifyIcon icon="bxl:google" className="fs-20 me-1" />{" "}
                        Sign in with Google
                      </Link>
                      <Link href="" className="btn btn-soft-primary">
                        <IconifyIcon
                          icon="bxl:facebook"
                          className="fs-20 me-1"
                        />{" "}
                        Sign in with Facebook
                      </Link>
                    </div>
                  </div>
                  <p className="text-danger text-center">
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/auth/sign-up"
                      className="text-dark fw-bold ms-1"
                    >
                      Sign Up
                    </Link>
                  </p>
                </div>
              </Col>
            </Row>
          </Col>
          <Col
            xxl={5}
            className="d-none d-xxl-flex position-relative p-0 h-100"
          >
            <Card className="h-100 w-100 mb-0 p-0 border-0 overflow-hidden position-relative">
              {/* Background image */}
              <div className="position-relative h-100 w-100">
                <Image
                  src={smallImg}
                  alt="small-img"
                  fill
                  className="object-fit-cover"
                />
              </div>

              {/* Gradient overlay */}
              <div className="gradient-bottom-up position-absolute bottom-0 start-0 w-100 h-100"></div>

              {/* Rotating text */}
              <div className="position-absolute top-50 start-0 p-5 text-white rotating-text-container">
                <h2
                  className={`fw-bold display-6 rotating-text ${
                    fade ? "fade-in" : "fade-out"
                  }`}
                >
                  {currentText}
                </h2>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default SignIn;
