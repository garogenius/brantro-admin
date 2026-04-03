"use client";

import { Modal, Button, Form, Row, Col } from 'react-bootstrap'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import FileUpload from '@/components/FileUpload'
import { FileAPI } from '@/lib/api/file.api'
import { UserModel } from '@/types/user.model'

const schema = z.object({
    name: z.string().min(1, 'Name is required'),
    emailAddress: z.string().email('Invalid email address'),
    priceRange: z.string().optional().nullable(),
    avatarUrl: z.string().optional().nullable(),
    coverUrl: z.string().optional().nullable(),
})

type EditUserProfileValues = z.infer<typeof schema>

interface EditUserProfileModalProps {
    show: boolean
    onHide: () => void
    loading?: boolean
    user: UserModel | null
    onSubmit: (values: Partial<UserModel>) => Promise<void> | void
}

const EditUserProfileModal = ({ show, onHide, loading, user, onSubmit }: EditUserProfileModalProps) => {
    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<EditUserProfileValues>({
        resolver: zodResolver(schema)
    })

    const [avatarFile, setAvatarFile] = useState<File | null>(null)
    const [coverFile, setCoverFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)

    useEffect(() => {
        if (user) {
            reset({
                name: user.name || '',
                emailAddress: user.emailAddress || '',
                priceRange: user.priceRange || '',
                avatarUrl: user.avatarUrl || null,
                coverUrl: user.coverUrl || null,
            })
        }
    }, [user, reset])

    const handleFormSubmit = async (values: EditUserProfileValues) => {
        try {
            setUploading(true)
            let finalAvatarUrl = values.avatarUrl
            let finalCoverUrl = values.coverUrl

            if (avatarFile) {
                const res = await FileAPI.uploadSingle(avatarFile, { prefix: 'avatars' })
                finalAvatarUrl = res.url
            }

            if (coverFile) {
                const res = await FileAPI.uploadSingle(coverFile, { prefix: 'covers' })
                finalCoverUrl = res.url
            }

            await onSubmit({
                ...values,
                avatarUrl: finalAvatarUrl,
                coverUrl: finalCoverUrl,
            })
            onHide()
        } catch (err) {
            console.error("Upload error", err)
        } finally {
            setUploading(false)
        }
    }

    return (
        <Modal show={show} onHide={onHide} centered size="lg">
            <Form onSubmit={handleSubmit(handleFormSubmit)}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit User Profile</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                    {...register('name')}
                                    isInvalid={!!errors.name}
                                    placeholder="Enter full name"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.name?.message}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control
                                    {...register('emailAddress')}
                                    isInvalid={!!errors.emailAddress}
                                    placeholder="Enter email address"
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.emailAddress?.message}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Price Range</Form.Label>
                                <Form.Control
                                    {...register('priceRange')}
                                    placeholder="e.g. 50k - 100k"
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <FileUpload
                                title="Profile Image"
                                type="images"
                                defaultUrl={user?.avatarUrl || undefined}
                                onChange={(file) => setAvatarFile(file)}
                            />
                        </Col>
                        <Col md={6}>
                            <FileUpload
                                title="Cover Image"
                                type="images"
                                defaultUrl={user?.coverUrl || undefined}
                                onChange={(file) => setCoverFile(file)}
                            />
                        </Col>
                    </Row>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="light" onClick={onHide} disabled={loading || uploading}>Cancel</Button>
                    <Button type="submit" variant="primary" disabled={loading || uploading} style={{ backgroundColor: '#003380', borderColor: '#003380' }}>
                        {loading || uploading ? 'Saving...' : 'Save Changes'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    )
}

export default EditUserProfileModal
