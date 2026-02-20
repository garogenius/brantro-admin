"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Button, Badge, Spinner } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { KycAPI } from "@/lib/api/kyc.api";
import { KycStatusPayload } from "@/types/kyc.model";
import Link from "next/link";

const KYCStatusCard = () => {
    const [status, setStatus] = useState<KycStatusPayload | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchStatus = async () => {
        try {
            setLoading(true);
            const res = await KycAPI.status();
            if (res?.success) {
                setStatus(res.payload as KycStatusPayload);
            }
        } catch (err) {
            console.error("Failed to fetch KYC status", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatus();
    }, []);

    if (loading) {
        return (
            <Card className="border-0 shadow-sm h-100">
                <CardBody className="d-flex align-items-center justify-content-center py-5">
                    <Spinner animation="border" variant="primary" size="sm" />
                    <span className="ms-2 text-muted">Loading KYC status...</span>
                </CardBody>
            </Card>
        );
    }

    const currentStatus = status?.status || "NOT_SET";

    const getStatusContent = () => {
        switch (currentStatus) {
            case "VERIFIED":
                return (
                    <div className="d-flex align-items-center gap-3">
                        <div className="avatar-md bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded">
                            <IconifyIcon icon="solar:check-circle-bold-duotone" className="fs-32 text-success" />
                        </div>
                        <div>
                            <h5 className="mb-1 text-success fw-bold">KYC Approved</h5>
                            <p className="text-muted small mb-0">Your identity has been successfully verified.</p>
                        </div>
                    </div>
                );
            case "PENDING":
                return (
                    <div className="d-flex align-items-center gap-3">
                        <div className="avatar-md bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded">
                            <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-32 text-warning" />
                        </div>
                        <div>
                            <h5 className="mb-1 text-warning fw-bold">Verification Pending</h5>
                            <p className="text-muted small mb-0">Your documents are being reviewed by our team.</p>
                            <div className="progress mt-2" style={{ height: '6px', width: '150px' }}>
                                <div
                                    className="progress-bar progress-bar-striped progress-bar-animated"
                                    role="progressbar"
                                    style={{ width: '60%', backgroundColor: '#003380' }}
                                ></div>
                            </div>
                        </div>
                    </div>
                );
            case "REJECTED":
                return (
                    <div className="d-flex align-items-center gap-3">
                        <div className="avatar-md bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded">
                            <IconifyIcon icon="solar:danger-bold-duotone" className="fs-32 text-danger" />
                        </div>
                        <div>
                            <h5 className="mb-1 text-danger fw-bold">KYC Rejected</h5>
                            <p className="text-muted small mb-0">Your verification was not successful. Please try again.</p>
                        </div>
                        <Link href="/kyc" className="ms-auto btn btn-soft-danger btn-sm">
                            Re-submit
                        </Link>
                    </div>
                );
            default:
                return (
                    <div className="d-flex align-items-center gap-3">
                        <div className="avatar-md bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded">
                            <IconifyIcon icon="solar:shield-user-bold-duotone" className="fs-32 text-primary" />
                        </div>
                        <div>
                            <h5 className="mb-1 text-dark fw-bold">Identity Verification</h5>
                            <p className="text-muted small mb-0">Verify your identity to unlock all premium features.</p>
                        </div>
                        <Link href="/kyc" className="ms-auto btn btn-sm" style={{ backgroundColor: '#003380', color: '#fff' }}>
                            Set up KYC
                        </Link>
                    </div>
                );
        }
    };

    return (
        <Card className="border-0 shadow-sm h-100 overflow-hidden">
            <CardBody className="position-relative">
                {getStatusContent()}

                {/* Visual Accent */}
                <div
                    className="position-absolute opacity-10"
                    style={{
                        top: '-20px',
                        right: '-20px',
                        fontSize: '100px',
                        transform: 'rotate(-15deg)',
                        pointerEvents: 'none'
                    }}
                >
                    <IconifyIcon
                        icon={currentStatus === "VERIFIED" ? "solar:shield-check-bold" : "solar:shield-keyhole-bold"}
                        className={currentStatus === "VERIFIED" ? "text-success" : "text-primary"}
                    />
                </div>
            </CardBody>
        </Card>
    );
};

export default KYCStatusCard;
