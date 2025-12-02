"use client";

import { Modal, Button, Form } from 'react-bootstrap'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  status: z.enum(['ACTIVE', 'INACTIVE', 'PENDING', 'SUSPENDED']),
  statusReason: z.string().min(1, 'Reason is required'),
  statusRemark: z.string().min(1, 'Remark is required'),
})

export type EditUserValues = z.infer<typeof schema>

interface EditUserModalProps {
  show: boolean
  onHide: () => void
  loading?: boolean
  initialValues?: Partial<EditUserValues>
  onSubmit: (values: any) => Promise<void> | void
}

const EditUserModal = ({ show, onHide, loading, initialValues, onSubmit }: EditUserModalProps) => {
  const { register, handleSubmit, reset } = useForm<EditUserValues | any>({ resolver: zodResolver(schema) as any })

  useEffect(() => {
    reset({
      status: initialValues?.status || 'ACTIVE',
      statusReason: initialValues?.statusReason || '',
      statusRemark: initialValues?.statusRemark || '',
    })
  }, [initialValues, reset])

  return (
    <Modal show={show} onHide={onHide} centered>
      <Form onSubmit={handleSubmit(async (values: any) => onSubmit(values))}>
        <Modal.Header closeButton>
          <Modal.Title>Update User Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select {...register('status')}>
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
              <option value="PENDING">PENDING</option>
              <option value="SUSPENDED">SUSPENDED</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Reason</Form.Label>
            <Form.Control placeholder="Enter reason" {...register('statusReason')} />
          </Form.Group>
          <Form.Group className="mb-0">
            <Form.Label>Remark</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Enter remark" {...register('statusRemark')} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={onHide} disabled={loading}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save changes'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default EditUserModal
