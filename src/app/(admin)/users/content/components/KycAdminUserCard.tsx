"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Button, Badge, Spinner, Modal, Form } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { KycAPI } from "@/lib/api/kyc.api";
import { AdminKycRecord } from "@/types/kyc.model";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { kycOverrideSchema, KycOverrideSchemaType } from "@/lib/validators/kyc.schema";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import ConfirmModal from "@/components/ConfirmModal";

interface KycAdminUserCardProps {
    userId: number;
}

const KycAdminUserCard = ({ userId }: KycAdminUserCardProps) => {
    const [record, setRecord] = useState<AdminKycRecord | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showOverrideModal, setShowOverrideModal] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const overrideForm = useForm<KycOverrideSchemaType>({
        resolver: zodResolver(kycOverrideSchema),
        defaultValues: {
            status: "VERIFIED",
            remark: "",
        },
    });

    const fetchKyc = async () => {
        try {
            setLoading(true);
            const res = await KycAPI.adminList({ filter: { userId }, size: 1 });
            if (res?.success) {
                const payload = res.payload as any;
                const found = payload?.page?.[0];
                setRecord(found || null);
            }
        } catch (err) {
            console.error("Failed to fetch KYC record", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) fetchKyc();
    }, [userId]);

    const getStatusBadge = (status?: string) => {
        if (!status) return <Badge bg="secondary">NOT SET</Badge>;
        if (status === "VERIFIED") return <Badge bg="success">VERIFIED</Badge>;
        if (status === "PENDING") return <Badge style={{ backgroundColor: "#003380", color: "#fff" }}>PENDING</Badge>;
        if (status === "REJECTED") return <Badge bg="danger">REJECTED</Badge>;
        return <Badge bg="secondary">{status}</Badge>;
    };

    const handleOverride = overrideForm.handleSubmit(async (values) => {
        if (!record) return;
        try {
            setSubmitting(true);
            const res = await KycAPI.adminOverride(record.id, values);
            if (res?.success) {
                toast.success("KYC status updated successfully");
                setShowOverrideModal(false);
                fetchKyc();
            } else {
                toast.error(res.message || "Failed to update KYC status");
            }
        } catch (err: any) {
            toast.error(err.message || "An error occurred");
        } finally {
            setSubmitting(false);
        }
    });

    if (loading) {
        return (
            <Card className="border-0 shadow-sm mb-3">
                <CardBody className="py-4 text-center">
                    <Spinner animation="border" variant="primary" size="sm" />
                    <span className="ms-2 text-muted">Loading KYC data...</span>
                </CardBody>
            </Card>
        );
    }

    if (!record) {
        return (
            <Card className="border-0 shadow-sm mb-3 bg-light-subtle">
                <CardBody className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3">
                        <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded">
                            <IconifyIcon icon="solar:shield-warning-bold-duotone" className="fs-24 text-secondary" />
                        </div>
                        <div>
                            <h6 className="mb-0 fw-bold">KYC Not Initiated</h6>
                            <p className="text-muted small mb-0">The user has not submitted any verification documents yet.</p>
                        </div>
                    </div>
                    <Badge bg="secondary">NOT SET</Badge>
                </CardBody>
            </Card>
        );
    }

    return (
        <>
            <Card className="border-0 shadow-sm mb-3">
                <CardBody>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center gap-3">
                            <div className={`avatar-sm ${record.status === 'VERIFIED' ? 'bg-success' : record.status === 'PENDING' ? 'bg-warning' : 'bg-danger'} bg-opacity-10 d-flex align-items-center justify-content-center rounded`}>
                                <IconifyIcon
                                    icon={record.status === 'VERIFIED' ? "solar:shield-check-bold-duotone" : "solar:shield-keyhole-bold-duotone"}
                                    className={`fs-24 ${record.status === 'VERIFIED' ? 'text-success' : record.status === 'PENDING' ? 'text-warning' : 'text-danger'}`}
                                />
                            </div>
                            <div>
                                <h6 className="mb-0 fw-bold">KYC Identity Verification</h6>
                                <p className="text-muted small mb-0">
                                    {record.documentType}: <span className="text-dark fw-medium">{record.documentNumber}</span>
                                </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                            {getStatusBadge(record.status)}
                            {record.status === "PENDING" && (
                                <Button
                                    variant="success"
                                    size="sm"
                                    disabled={submitting}
                                    onClick={() => {
                                        overrideForm.setValue("status", "VERIFIED");
                                        overrideForm.setValue("remark", "Approved by admin via quick action");
                                        setShowConfirm(true);
                                    }}
                                >
                                    Approve Now
                                </Button>
                            )}
                            <Button
                                variant="soft-primary"
                                size="sm"
                                onClick={() => {
                                    overrideForm.reset({ status: record.status as any || "VERIFIED", remark: record.remark || "" });
                                    setShowOverrideModal(true);
                                }}
                            >
                                Manage
                            </Button>
                        </div>
                    </div>

                    {record.remark && (
                        <div className="p-2 bg-light rounded small mt-2">
                            <strong className="text-dark">Admin Remark:</strong> {record.remark}
                        </div>
                    )}
                </CardBody>
            </Card>

            <Modal show={showOverrideModal} onHide={submitting ? undefined : () => setShowOverrideModal(false)} centered>
                <Form onSubmit={handleOverride}>
                    <Modal.Header closeButton={!submitting}>
                        <Modal.Title className="fs-5">Manage User KYC</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Status</Form.Label>
                            <Form.Select {...overrideForm.register("status")}>
                                <option value="VERIFIED">VERIFIED</option>
                                <option value="PENDING">PENDING</option>
                                <option value="REJECTED">REJECTED</option>
                            </Form.Select>
                        </Form.Group>
                        <TextAreaFormInput
                            control={overrideForm.control}
                            name="remark"
                            label="Reason / Remark"
                            placeholder="Provide a reason for this status change..."
                            rows={3}
                        />
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="light" onClick={() => setShowOverrideModal(false)} disabled={submitting}>
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            type="button"
                            disabled={submitting}
                            onClick={() => setShowConfirm(true)}
                            style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                        >
                            Update Status
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>

            <ConfirmModal
                show={showConfirm}
                title="Confirm KYC Update"
                message={`Are you sure you want to change the KYC status to ${overrideForm.getValues("status")}?`}
                loading={submitting}
                onCancel={() => setShowConfirm(false)}
                onConfirm={async () => {
                    setShowConfirm(false);
                    await handleOverride();
                }}
            />
        </>
    );
};

export default KycAdminUserCard;
