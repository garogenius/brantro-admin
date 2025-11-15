"use client";

import { Modal, Button } from "react-bootstrap";
import IconifyIcon from "./wrappers/IconifyIcon";
import confetti from "canvas-confetti";
import { useEffect } from "react";

interface AlertModalProps {
  show: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  type?: "success" | "error" | "info";
}

const modalStyles: Record<string, any> = {
  success: {
    icon: "bxs:check-circle",
    color: "text-success",
    accent: "#28a745",
  },
  error: {
    icon: "bxs:error-circle",
    color: "text-danger",
    accent: "#dc3545",
  },
  info: {
    icon: "bxs:info-circle",
    color: "text-primary",
    accent: "#0d6efd",
  },
};

export default function AlertModal({
  show,
  onClose,
  title = "Success!",
  message = "Your operation was successful.",
  type = "success",
}: AlertModalProps) {
  const { icon, color, accent } = modalStyles[type];

  useEffect(() => {
    if (show && type === "success") {
      confetti({
        zIndex: 9999,
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  }, [show, type]);

  return (
    <Modal show={show} centered backdrop="static" keyboard={false}>
      <div
        className="p-4 text-center rounded-4 shadow-lg animate-modal"
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Celebration Emoji Burst */}
        {type === "success" && <div className="emoji-burst mb-2">🎉🎊</div>}

        {/* Icon */}
        <div className="mb-3">
          <IconifyIcon icon={icon} className={`fs-1 ${color}`} />
        </div>

        {/* Title */}
        <h4 className="fw-bold mb-2">{title}</h4>

        {/* Message */}
        <p className="text-muted mb-3">{message}</p>

        {/* Button */}
        <Button
          className="px-4 rounded-pill fw-semibold bg-primary border-primary"
          style={{ backgroundColor: accent, borderColor: accent }}
          onClick={onClose}
        >
          Continue
        </Button>
      </div>
    </Modal>
  );
}
