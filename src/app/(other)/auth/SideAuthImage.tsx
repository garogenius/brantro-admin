"use client";

import Image from "next/image";
import { Card } from "react-bootstrap";
import { useEffect, useState } from "react";
import signingBg from "@/assets/images/signin-bg2.png";

const defaultTexts = [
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

export default function SideAuthImage() {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const typingSpeed = 60;
  const deletingSpeed = 40;
  const pauseAfterTyping = 2000;

  useEffect(() => {
    const currentPhrase = defaultTexts[textIndex];

    let timeout: any;

    if (!isDeleting && charIndex <= currentPhrase.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.slice(0, charIndex));
        setCharIndex(charIndex + 1);
      }, typingSpeed);
    } else if (isDeleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.slice(0, charIndex));
        setCharIndex(charIndex - 1);
      }, deletingSpeed);
    } else if (charIndex > currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseAfterTyping);
    } else if (charIndex < 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % defaultTexts.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <Card className="h-100 w-100 mb-0 p-0 border-0 overflow-hidden position-relative">
      <div className="position-relative h-100 w-100">
        <Image
          src={signingBg}
          alt="auth-bg"
          fill
          className="object-fit-cover"
        />
      </div>

      <div className="gradient-bottom-up position-absolute bottom-0 start-0 w-100 h-100"></div>

      <div className="position-absolute top-50 start-0 p-5 text-white rotating-text-container">
        <h2 className="fw-bold display-6 typing-text text-white">
          {displayText}
          <span className="cursor">|</span>
        </h2>
      </div>

      <style jsx>{`
        .typing-text {
          white-space: normal; /* allow text to wrap */
          word-break: break-word; /* break long words if necessary */
          max-width: 500px; /* ensures nice wrapping */
          line-height: 1.3;
        }

        .cursor {
          display: inline-block;
          margin-left: 4px;
          width: 4px;
          height: 28px;
          background: #ffffff;
          animation: blink 0.7s infinite;
        }

        @keyframes blink {
          0% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </Card>
  );
}
