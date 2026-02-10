"use client";

import { useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import Spinner from "@/components/Spinner";

interface AdCampaignAdminCancelFormValues {
    reason: string;
    refund: boolean;
}

interface AdCampaignAdminCancelModalProps {
    show: boolean;
    onHide: () => void;
    onSubmit: (values: AdCampaignAdminCancelFormValues) => Promise<void>;
    loading?: boolean;
}

const AdCampaignAdminCancelModal = ({
    show,
    onHide,
    onSubmit,
    loading = false,
}: AdCampaignAdminCancelModalProps) => {
    const { control, register, handleSubmit, reset } = useForm<AdCampaignAdminCancelFormValues>({
        defaultValues: {
            reason: "",
            refund: false,
        },
    });

    useEffect(() => {
        if (show) {
            reset({
                reason: "",
                refund: false,
            });
        }
    }, [show, reset]);

    const handleHide = () => {
        if (!loading) {
            onHide();
        }
    };

    return (
        <Modal show={show} onHide={handleHide} centered dialogClassName="modal-md">
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Modal.Header closeButton={!loading}>
                    <Modal.Title className="fs-5 text-danger">Admin Campaign Cancellation</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <p className="text-muted small mb-3">
                        Please provide a reason for cancelling this campaign. You can also specify if a refund should be issued.
                    </p>

                    <TextAreaFormInput
                        control={control}
                        name="reason"
                        label="Cancellation Reason"
                        rows={3}
                        required={true}
                        placeholder="Enter the reason for cancellation..."
                    />

                    <Form.Group className="mt-3 mb-2">
                        <Form.Check
                            type="checkbox"
                            id="refund-checkbox"
                            label="Issue refund to advertiser wallet?"
                            {...register("refund")}
                        />
                    </Form.Group>
                </Modal.Body>

                <Modal.Footer className="justify-content-end">
                    <Button variant="light" onClick={handleHide} disabled={loading}>
                        Close
                    </Button>
                    <Button
                        variant="danger"
                        type="submit"
                        disabled={loading}
                    >
                        {loading && <Spinner size="sm" className="me-2" />}
                        Confirm Cancellation
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default AdCampaignAdminCancelModal;
