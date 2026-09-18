"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Button, Badge, Table, Modal } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import Spinner from "@/components/Spinner";
import EmptyState from "@/components/EmptyState";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useAuthStore } from "@/store/auth.store";
import { KycAPI } from "@/lib/api/kyc.api";
import {
  kycFaceSchema,
  kycInitiateSchema,
  KycFaceSchemaType,
  KycInitiateSchemaType,
} from "@/lib/validators/kyc.schema";
import type { KycHistoryItem, KycStatusPayload } from "@/types/kyc.model";

const KycFlow = () => {
  const authenticatedUser = useAuthStore(state => state.user);

  const isBusinessAccount = useMemo(() => {
    const accountType =
      authenticatedUser?.accountType ||
      authenticatedUser?.type ||
      authenticatedUser?.account?.type ||
      authenticatedUser?.account_type;

    if (String(accountType || "").toUpperCase() === "BUSINESS") return true;
    if (String(accountType || "").toUpperCase() === "INDIVIDUAL") return false;

    // Fallback: treat some organization-like roles as business
    const role = String(authenticatedUser?.role || "").toUpperCase();
    const businessRoles = ["MEDIA_HOUSE", "RADIO_STATION", "TV_STATION"];
    return businessRoles.includes(role);
  }, [authenticatedUser]);

  const documentType = isBusinessAccount ? "CAC" : "NIN";

  const [activeStep, setActiveStep] = useState<number>(1);
  const [documentNumber, setDocumentNumber] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusPayload, setStatusPayload] = useState<KycStatusPayload | null>(null);
  const [resendSeconds, setResendSeconds] = useState<number>(0);
  const [lastInitiatePayload, setLastInitiatePayload] = useState<any>(null);
  const [otpDigits, setOtpDigits] = useState<string[]>(Array.from({ length: 6 }).map(() => ""));
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otpTouched, setOtpTouched] = useState(false);

  const [showFaceModal, setShowFaceModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturedFaceDataUrl, setCapturedFaceDataUrl] = useState<string | null>(null);
  const [faceCountdown, setFaceCountdown] = useState<number>(0);

  const initiateForm = useForm<KycInitiateSchemaType>({
    resolver: zodResolver(kycInitiateSchema),
    defaultValues: {
      documentNumber: "",
      fullName: authenticatedUser?.name || "",
      phoneNumber: authenticatedUser?.phoneNumber || "",
      address: authenticatedUser?.address || "",
    },
  });

  const faceForm = useForm<KycFaceSchemaType>({
    resolver: zodResolver(kycFaceSchema),
    defaultValues: { documentNumber: "", imageBase64: "" },
  });

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const t = setInterval(() => setResendSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [resendSeconds]);

  useEffect(() => {
    if (!showFaceModal) return;
    if (faceCountdown <= 0) return;
    const t = setInterval(() => {
      setFaceCountdown((s) => s - 1);
    }, 1000);
    return () => clearInterval(t);
  }, [showFaceModal, faceCountdown]);

  const fetchStatus = async () => {
    try {
      setStatusLoading(true);
      const res = await KycAPI.status();
      if (res?.success) {
        setStatusPayload(res.payload as any);
      }
    } catch (err: any) {
      toast.error(err.message || "Unable to load KYC status");
    } finally {
      setStatusLoading(false);
    }
  };

  useEffect(() => {
    if (authenticatedUser) {
      initiateForm.reset({
        documentNumber: "",
        fullName: authenticatedUser.name || "",
        phoneNumber: authenticatedUser.phoneNumber || "",
        address: authenticatedUser.address || "",
      });
    }
  }, [authenticatedUser, initiateForm]);

  useEffect(() => {
    if (authenticatedUser?.id) {
       fetchStatus();
    }
  }, [authenticatedUser]);

  const getStatusBadge = (status?: string) => {
    if (!status) return <Badge bg="secondary">N/A</Badge>;
    if (status === "VERIFIED") return <Badge bg="success">VERIFIED</Badge>;
    if (status === "PENDING") return <Badge style={{ backgroundColor: "#003380", color: "#fff" }}>PENDING</Badge>;
    if (status === "REJECTED") return <Badge bg="danger">REJECTED</Badge>;
    return <Badge bg="secondary">{status}</Badge>;
  };

  const onInitiate = initiateForm.handleSubmit(async (values) => {
    try {
      setLoading(true);
      const payload = {
        documentType,
        documentNumber: values.documentNumber,
        fullName: values.fullName,
        phoneNumber: values.phoneNumber,
        address: values.address,
      };
      setLastInitiatePayload(payload);
      const res = await KycAPI.initiate(payload);
      if (res?.success) {
        toast.success(res.message || "KYC initiated");
        setDocumentNumber(values.documentNumber);
        faceForm.setValue("documentNumber", values.documentNumber);
        
        const responseStatus = (res as any)?.status || (res as any)?.payload?.status;

        if (responseStatus === "FACE_REQUIRED") {
           setShowFaceModal(true);
           await openCamera();
        } else if (responseStatus === "OTP_REQUIRED") {
           setActiveStep(2);
           setResendSeconds(60);
           setOtpDigits(Array.from({ length: 6 }).map(() => ""));
           setOtpTouched(false);
           setCapturedFaceDataUrl(null);
        } else if (responseStatus === "VERIFIED" || responseStatus === "COMPLETED") {
           setShowSuccessModal(true);
        } else {
           // fallback just in case
           setActiveStep(2);
           setResendSeconds(60);
           setOtpDigits(Array.from({ length: 6 }).map(() => ""));
           setOtpTouched(false);
           setCapturedFaceDataUrl(null);
        }

        fetchStatus();
      } else {
        toast.error(res.message || "Unable to initiate KYC");
      }
    } catch (err: any) {
      toast.error(err.message || "Unable to initiate KYC");
    } finally {
      setLoading(false);
    }
  });

  const openCamera = async () => {
    try {
      setCameraReady(false);
      setCapturedFaceDataUrl(null);
      setFaceCountdown(10);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraReady(true);
      }
    } catch (err: any) {
      toast.error(err?.message || "Unable to access camera");
      setCameraReady(false);
    }
  };

  const stopCamera = () => {
    try {
      const stream = streamRef.current;
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    } catch {
      // ignore
    } finally {
      streamRef.current = null;
      setCameraReady(false);
    }
  };

  const handleCloseFaceModal = () => {
    stopCamera();
    setShowFaceModal(false);
    setCapturedFaceDataUrl(null);
    setFaceCountdown(0);
  };

  const captureFaceFrame = () => {
    const video = videoRef.current;
    if (!video) return;
    const w = video.videoWidth || 640;
    const h = video.videoHeight || 480;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    setCapturedFaceDataUrl(dataUrl);
    const base64 = dataUrl.includes(",") ? dataUrl.split(",")[1] : dataUrl;
    faceForm.setValue("imageBase64", base64, { shouldValidate: true });
  };

  useEffect(() => {
    if (!showFaceModal) return;
    if (faceCountdown !== 0) return;
    if (!cameraReady) return;
    if (capturedFaceDataUrl) return;
    // Auto-capture when countdown reaches 0
    captureFaceFrame();
    // Auto-submit immediately after capture
    setTimeout(() => {
      if (faceForm.getValues("imageBase64")) {
        onSubmitFace();
      }
    }, 300);
  }, [showFaceModal, faceCountdown, cameraReady, capturedFaceDataUrl]);

  const onVerifyOtp = async () => {
    try {
      setLoading(true);
      const otp = otpDigits.join("");
      if (otp.length !== 6) {
        toast.error("Enter the 6-digit OTP");
        return;
      }
      const payload = { documentNumber, otp };
      const res = await KycAPI.verifyOtp(payload);
      if (res?.success) {
        toast.success(res.message || "OTP verified");
        // Open face verification modal after OTP success
        setShowFaceModal(true);
        await openCamera();
        fetchStatus();
      } else {
        toast.error(res.message || "Unable to verify OTP");
      }
    } catch (err: any) {
      toast.error(err.message || "Unable to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  const onSubmitFace = faceForm.handleSubmit(async (values) => {
    try {
      setLoading(true);
      const res = await KycAPI.submitFace(values);
      if (res?.success) {
        toast.success(res.message || "Face submitted");
        handleCloseFaceModal();
        setShowSuccessModal(true);
        fetchStatus();
      } else {
        toast.error(res.message || "Unable to submit face");
      }
    } catch (err: any) {
      toast.error(err.message || "Unable to submit face");
    } finally {
      setLoading(false);
    }
  });

  const canResend = resendSeconds <= 0 && lastInitiatePayload;

  const resendOtp = async () => {
    if (!lastInitiatePayload) return;
    try {
      setLoading(true);
      const res = await KycAPI.initiate(lastInitiatePayload);
      if (res?.success) {
        toast.success("OTP resent");
        setResendSeconds(60);
      } else {
        toast.error(res.message || "Unable to resend OTP");
      }
    } catch (err: any) {
      toast.error(err.message || "Unable to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  const history: KycHistoryItem[] = ((statusPayload as any)?.history || []) as any;
  const currentStatus = (statusPayload as any)?.status;

  const otpError =
    otpTouched && otpDigits.join("").length !== 6 ? "OTP must be 6 digits" : "";

  const handleOtpChange = (idx: number, value: string) => {
    setOtpTouched(true);
    const v = value.replace(/\D/g, "").slice(0, 1);
    setOtpDigits((prev) => {
      const next = [...prev];
      next[idx] = v;
      return next;
    });
    if (v && otpRefs.current[idx + 1]) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[idx] && otpRefs.current[idx - 1]) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  return (
    <Row className="g-2">
      <Col xl={8}>
        <Card className="border-0 shadow-sm">
          <CardHeader className="d-flex justify-content-between align-items-center">
            <CardTitle as="h4" className="mb-0">KYC Verification</CardTitle>
            <div className="d-flex align-items-center gap-2">
              <span className="text-muted small">Account:</span>
              <Badge bg="secondary">{isBusinessAccount ? "BUSINESS" : "INDIVIDUAL"}</Badge>
            </div>
          </CardHeader>
          <CardBody>
            {(currentStatus === "VERIFIED" || currentStatus === "PENDING") ? (
                <div className="text-center py-5">
                  <IconifyIcon icon={currentStatus === "VERIFIED" ? "solar:shield-check-bold-duotone" : "solar:hourglass-line-duotone"} className={currentStatus === "VERIFIED" ? "text-success" : "text-primary"} style={{ fontSize: '64px' }} />
                  <h4 className="mt-3">{currentStatus === "VERIFIED" ? "Identity Verified" : "Verification in Progress"}</h4>
                  <p className="text-muted">
                    {currentStatus === "VERIFIED" 
                      ? "Your identity has been successfully verified. You now have full access to all features." 
                      : "Your KYC application has been submitted and is currently being reviewed by our team. You will be notified once it's approved."}
                  </p>
                </div>
            ) : (
              <>
                {activeStep === 1 && (
                  <form onSubmit={onInitiate}>
                    <Row className="g-2">
                      <Col md={6}>
                        <TextFormInput
                          control={initiateForm.control}
                          name="documentNumber"
                          label={`${documentType} Number`}
                          placeholder={documentType === "NIN" ? "e.g. 12345678901" : "e.g. RC1234567"}
                        />
                      </Col>
                      <Col md={6}>
                        <TextFormInput
                          control={initiateForm.control}
                          name="fullName"
                          label="Full Name"
                          placeholder={isBusinessAccount ? "Brantro Technologies Limited" : "John Doe"}
                        />
                      </Col>
                      <Col md={6}>
                        <TextFormInput
                          control={initiateForm.control}
                          name="phoneNumber"
                          label="Phone Number"
                          placeholder="e.g. 08012345678"
                        />
                      </Col>
                      <Col md={6}>
                        <TextAreaFormInput
                          control={initiateForm.control}
                          name="address"
                          label="Address"
                          rows={2}
                        />
                      </Col>
                      <Col xs={12} className="d-flex justify-content-end">
                        <Button
                          type="submit"
                          disabled={loading}
                          style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                        >
                          {loading && <Spinner size="sm" className="me-2" />}
                          Continue
                        </Button>
                      </Col>
                    </Row>
                  </form>
                )}

            {activeStep === 2 && (
              <div className="mt-2">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <div className="fw-semibold">Enter OTP</div>
                    <div className="text-muted small">We sent a 6-digit OTP to your phone/email.</div>
                  </div>
                  <Badge bg="secondary">{documentNumber || "-"}</Badge>
                </div>

                <div className="d-flex justify-content-center gap-2 flex-wrap">
                  {otpDigits.map((d, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      value={d}
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      className="form-control text-center fw-bold"
                      style={{ width: 48, height: 54, fontSize: 20 }}
                      maxLength={1}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    />
                  ))}
                </div>

                {otpError && (
                  <div className="text-danger small text-center mt-2">{otpError}</div>
                )}

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div className="text-muted small">
                    {resendSeconds > 0 ? `Resend in ${resendSeconds}s` : "Didn't receive OTP?"}
                  </div>
                  <div className="d-flex gap-2">
                    <Button variant="light" type="button" onClick={() => setActiveStep(1)} disabled={loading}>
                      Back
                    </Button>
                    <Button
                      variant="outline-primary"
                      type="button"
                      disabled={!canResend || loading}
                      onClick={resendOtp}
                    >
                      Resend OTP
                    </Button>
                    <Button
                      type="button"
                      disabled={loading}
                      style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                      onClick={onVerifyOtp}
                    >
                      {loading && <Spinner size="sm" className="me-2" />}
                      Verify OTP
                    </Button>
                  </div>
                </div>
              </div>
            )}
              </>
            )}
          </CardBody>
        </Card>
      </Col>

      <Col xl={4}>
        <Card className="border-0 shadow-sm">
          <CardHeader className="d-flex justify-content-between align-items-center">
            <CardTitle as="h4" className="mb-0">My KYC Status</CardTitle>
            <Button variant="light" size="sm" onClick={fetchStatus} disabled={statusLoading}>
              <IconifyIcon icon="bx:refresh" />
            </Button>
          </CardHeader>
          <CardBody>
            {statusLoading && (
              <div className="text-center py-4">
                <Spinner />
              </div>
            )}

            {!statusLoading && !statusPayload && (
              <EmptyState title="KYC" message="No KYC status found" />
            )}

            {!statusLoading && statusPayload && (
              <>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="text-muted small">Current Status</div>
                  {getStatusBadge(currentStatus)}
                </div>

                {currentStatus === "REJECTED" && (statusPayload as any)?.rejectionReason && (
                  <div className="alert alert-danger p-2 small mb-3 border-danger bg-danger-subtle text-danger" style={{ backdropFilter: 'blur(10px)', animation: 'fadeIn 0.5s ease-in-out' }}>
                    <strong>Rejection Reason:</strong> {(statusPayload as any).rejectionReason}
                  </div>
                )}

                <div className="border rounded p-3 bg-light-subtle">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted small">Document</span>
                    <span className="fw-medium">{(statusPayload as any)?.documentType || documentType}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted small">Number</span>
                    <span className="fw-medium">{(statusPayload as any)?.documentNumber || documentNumber || "-"}</span>
                  </div>
                </div>

                <div className="mt-3">
                  <h6 className="mb-2">History</h6>
                  {history.length === 0 ? (
                    <EmptyState title="History" message="No history available" />
                  ) : (
                    <div className="table-responsive">
                      <Table className="align-middle mb-0 table-hover table-centered">
                        <thead className="bg-light-subtle">
                          <tr>
                            <th>Status</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {history.map((h) => (
                            <tr key={h.id}>
                              <td>{getStatusBadge(h.status)}</td>
                              <td>{h.createdAt ? new Date(h.createdAt).toLocaleDateString() : "-"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  )}
                </div>
              </>
            )}
          </CardBody>
        </Card>
      </Col>

      {/* Face Verification Modal */}
      <Modal show={showFaceModal} onHide={loading ? undefined : handleCloseFaceModal} centered size="lg">
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Face Verification</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-2 text-muted small d-flex justify-content-between align-items-center">
            <span>Allow camera access, position your face in the frame. Auto-capture starts immediately.</span>
            {faceCountdown > 0 && (
              <Badge style={{ backgroundColor: "#003380", color: "#fff" }}>
                Capturing in {faceCountdown}s
              </Badge>
            )}
          </div>

          <div className="border rounded bg-dark-subtle p-2">
            <video
              ref={videoRef}
              style={{ width: "100%", borderRadius: 8 }}
              playsInline
              muted
              autoPlay
            />
          </div>
          {!cameraReady && (
            <div className="text-muted small mt-2">
              Camera not started yet. If you denied permission, allow it in your browser settings and click "Restart Camera".
            </div>
          )}

          {capturedFaceDataUrl && (
            <div className="mt-3">
              <div className="text-muted small mb-2">Captured Preview</div>
              <img
                src={capturedFaceDataUrl}
                alt="Captured face"
                className="img-thumbnail"
                style={{ maxWidth: 220 }}
              />
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="justify-content-between">
          <Button variant="light" onClick={handleCloseFaceModal} disabled={loading}>
            Cancel
          </Button>
          <div className="d-flex gap-2">
            <Button
              variant="outline-primary"
              type="button"
              disabled={loading}
              onClick={async () => {
                stopCamera();
                await openCamera();
              }}
            >
              Restart Camera
            </Button>
            <Button
              variant="primary"
              type="button"
              disabled={loading}
              onClick={captureFaceFrame}
              style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
            >
              Capture
            </Button>
            <Button
              variant="primary"
              type="button"
              disabled={loading || !faceForm.getValues("imageBase64")}
              onClick={() => onSubmitFace()}
              style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
            >
              {loading && <Spinner size="sm" className="me-2" />}
              Verify Face
            </Button>
          </div>
        </Modal.Footer>
      </Modal>

      {/* Success Modal */}
      <Modal show={showSuccessModal} onHide={() => setShowSuccessModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fs-5">KYC Submitted</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex align-items-start gap-2">
            <IconifyIcon icon="solar:check-circle-bold-duotone" className="fs-24 text-success" />
            <div>
              <div className="fw-semibold">KYC completed</div>
              <div className="text-muted small">
                Your KYC has been submitted successfully. Please wait for admin verification.
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
            onClick={() => setShowSuccessModal(false)}
          >
            Done
          </Button>
        </Modal.Footer>
      </Modal>
    </Row>
  );
};

export default KycFlow;


