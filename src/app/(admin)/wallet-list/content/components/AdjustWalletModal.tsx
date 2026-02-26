"use client";

import { useState, useEffect } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';
import useWallet from '@/hooks/useWallet';

interface AdjustWalletModalProps {
    show: boolean;
    onHide: () => void;
    onSuccess: () => void;
    initialEmail?: string;
}

const AdjustWalletModal = ({ show, onHide, onSuccess, initialEmail }: AdjustWalletModalProps) => {
    const { adjustWallet, loading } = useWallet();
    const [formData, setFormData] = useState({
        type: 'UPDATE',
        emailAddress: initialEmail || '',
        amount: 0,
        reason: '',
    });
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (show && initialEmail) {
            setFormData(prev => ({ ...prev, emailAddress: initialEmail }));
        }
    }, [show, initialEmail]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        try {
            const response = await adjustWallet({
                ...formData,
                amount: Number(formData.amount),
            });
            if (response?.success) {
                setSuccess(true);
                setTimeout(() => {
                    onSuccess();
                    onHide();
                    setFormData({ type: 'UPDATE', emailAddress: '', amount: 0, reason: '' });
                    setSuccess(false);
                }, 1500);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to adjust wallet');
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Adjust Wallet Balance</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    {error && <Alert variant="danger">{error}</Alert>}
                    {success && <Alert variant="success">Wallet adjusted successfully!</Alert>}

                    <Form.Group className="mb-3">
                        <Form.Label>Adjustment Type</Form.Label>
                        <Form.Select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            required
                        >
                            <option value="UPDATE">Update</option>
                            <option value="WITHDRAW">Withdraw</option>
                            <option value="DEPOSIT">Deposited</option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>User Email Address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="user@example.com"
                            value={formData.emailAddress}
                            onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Amount (NGN)</Form.Label>
                        <Form.Control
                            type="number"
                            placeholder="5000000"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
                            required
                        />
                        <Form.Text className="text-muted">
                            Use positive for credit, negative for debit (depending on API behavior).
                            Based on sample, it seems to be an absolute value for 'UPDATE'.
                        </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Reason</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            placeholder="Reason for adjustment"
                            value={formData.reason}
                            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                            required
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onHide} disabled={loading}>
                        Cancel
                    </Button>
                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? 'Processing...' : 'Submit Adjustment'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default AdjustWalletModal;
