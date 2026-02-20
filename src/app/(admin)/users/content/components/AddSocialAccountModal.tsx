"use client";

import { Modal, Button, Form, Row, Col } from 'react-bootstrap'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { socialAccountSchema, SocialAccountSchemaType } from '@/lib/validators/social-account.schema'

interface AddSocialAccountModalProps {
    show: boolean
    onHide: () => void
    loading?: boolean
    userId?: number
    onSubmit: (values: any) => Promise<void> | void
}

const AddSocialAccountModal = ({ show, onHide, loading, userId, onSubmit }: AddSocialAccountModalProps) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<SocialAccountSchemaType | any>({
        resolver: zodResolver(socialAccountSchema),
        defaultValues: {
            platform: '',
            handle: '',
            profileUrl: '',
            followers: 0,
            isPrimary: false,
            isActive: true,
            userId: userId
        }
    })

    useEffect(() => {
        if (show) {
            reset({
                platform: '',
                handle: '',
                profileUrl: '',
                followers: 0,
                isPrimary: false,
                isActive: true,
                userId: userId
            })
        }
    }, [show, reset, userId])

    const onFormSubmit = (values: any) => {
        onSubmit({ ...values, userId })
    }

    return (
        <Modal show={show} onHide={onHide} centered size="lg">
            <Form onSubmit={handleSubmit(onFormSubmit)}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Social Account</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Platform</Form.Label>
                                <Form.Select {...register('platform')} isInvalid={!!errors.platform}>
                                    <option value="">Select Platform</option>
                                    <option value="Instagram">Instagram</option>
                                    <option value="Facebook">Facebook</option>
                                    <option value="Twitter">Twitter (X)</option>
                                    <option value="TikTok">TikTok</option>
                                    <option value="Youtube">Youtube</option>
                                    <option value="LinkedIn">LinkedIn</option>
                                    <option value="Snapchat">Snapchat</option>
                                    <option value="Other">Other</option>
                                </Form.Select>
                                <Form.Control.Feedback type="invalid">
                                    {errors.platform?.message as string}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Handle / Username</Form.Label>
                                <Form.Control
                                    placeholder="@username"
                                    {...register('handle')}
                                    isInvalid={!!errors.handle}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.handle?.message as string}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Profile URL</Form.Label>
                        <Form.Control
                            placeholder="https://platform.com/username"
                            {...register('profileUrl')}
                            isInvalid={!!errors.profileUrl}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.profileUrl?.message as string}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Followers Count</Form.Label>
                                <Form.Control
                                    type="number"
                                    placeholder="0"
                                    {...register('followers')}
                                    isInvalid={!!errors.followers}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.followers?.message as string}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col md={6} className="d-flex align-items-center mt-2">
                            <div className="d-flex gap-4">
                                <Form.Check
                                    type="checkbox"
                                    label="Is Primary"
                                    id="isPrimary"
                                    {...register('isPrimary')}
                                />
                                <Form.Check
                                    type="checkbox"
                                    label="Is Active"
                                    id="isActive"
                                    {...register('isActive')}
                                />
                            </div>
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={onHide} disabled={loading}>Cancel</Button>
                    <Button type="submit" variant="primary" disabled={loading} style={{ backgroundColor: '#003380', borderColor: '#003380' }}>
                        {loading ? 'Adding...' : 'Add Account'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    )
}

export default AddSocialAccountModal
