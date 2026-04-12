"use client";

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, CardTitle, Col, Row, Button, Table, Badge } from 'react-bootstrap'
import EmptyState from '@/components/EmptyState'
import ConfirmModal from '@/components/ConfirmModal'
import { useSearchParams } from 'next/navigation'
import { useState, useEffect, useCallback } from 'react'
import useCampaignProofs from '@/hooks/useCampaignProofs'
import ProofPreviewModal from './components/ProofPreviewModal'
import Pagination from '@/components/Pagination'
import { CampaignProofModel } from '@/types/campaign-proof.model'

const AdProofList = () => {
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type')

  const {
    proofs,
    fetching,
    loading,
    getAllProofs,
    updateProofStatus,
    filter,
    setFilter,
    currentPage,
    setCurrentPage,
    totalPages,
  } = useCampaignProofs()

  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [selectedProof, setSelectedProof] = useState<CampaignProofModel | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [confirmAction, setConfirmAction] = useState<{ status: string; id: number } | null>(null)

  const fetchProofs = useCallback(() => {
    getAllProofs()
  }, [getAllProofs])

  useEffect(() => {
    if (typeParam) {
      setFilter((prev: any) => ({ ...prev, type: typeParam }))
    } else {
      setFilter((prev: any) => {
        const newFilter = { ...prev };
        delete newFilter.type;
        return newFilter;
      });
    }
  }, [typeParam, setFilter]);

  // Fetch proofs on mount or when type changes
  useEffect(() => {
    fetchProofs()
  }, [fetchProofs, typeParam])

  const getPageTitle = () => {
    if (typeParam === 'BILLBOARD') return 'Billboard Ads Proof'
    if (typeParam === 'SCREEN') return 'Digital Screen Ads Proof'
    if (typeParam === 'WALL') return 'Wall Ads Proof'
    if (typeParam === 'VEHICLE') return 'Vehicle Ads Proof'
    return 'Campaign Proofs'
  }

  const handleAction = (status: string, id: number) => {
    setConfirmAction({ status, id })
    setShowConfirm(true)
  }

  const executeAction = async () => {
    if (!confirmAction) return
    const { status, id } = confirmAction
    await updateProofStatus(id, status)
    // Refresh the list after status update
    await getAllProofs()
    setShowConfirm(false)
    setConfirmAction(null)
  }

  const handlePreview = (proof: CampaignProofModel) => {
    setSelectedProof(proof)
    setShowPreviewModal(true)
  }

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'PENDING':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
      case 'APPROVED':
        return <Badge bg="success">Approved</Badge>;
      case 'REJECTED':
        return <Badge bg="danger">Rejected</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Row>
      <ProofPreviewModal
        show={showPreviewModal}
        proof={selectedProof}
        onHide={() => setShowPreviewModal(false)}
        onApprove={(id) => handleAction('APPROVED', id)}
        onReject={(id) => handleAction('REJECTED', id)}
      />

      <ConfirmModal
        show={showConfirm}
        title={`${confirmAction?.status} Proof?`}
        message={`Are you sure you want to ${confirmAction?.status?.toLowerCase()} this proof?`}
        loading={loading}
        onConfirm={executeAction}
        onCancel={() => setShowConfirm(false)}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">{getPageTitle()}</CardTitle>
          </CardHeader>
        </Card>

        <div className="mt-3">
          {fetching && (
            <Card>
              <Card.Body className="placeholder-glow">
                <div className="placeholder col-12 mb-2" />
                <div className="placeholder col-10 mb-2" />
                <div className="placeholder col-8" />
              </Card.Body>
            </Card>
          )}

          {!fetching && proofs.length === 0 && (
            <EmptyState title="Campaign Proofs" message="No proofs found" />
          )}

          {!fetching && proofs.length > 0 && (
            <Card>
              <Card.Body className="p-0">
                <Table responsive className="mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th>ID</th>
                      <th>Booking ID</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {proofs.map((proof) => (
                      <tr key={proof.id}>
                        <td>{proof.id}</td>
                        <td>{proof.bookingId}</td>
                        <td>{proof.proofType}</td>
                        <td>{getStatusBadge(proof.status)}</td>
                        <td>{proof.createdAt ? new Date(proof.createdAt).toLocaleDateString() : '-'}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <Button
                              size="sm"
                              variant="outline-primary"
                              onClick={() => handlePreview(proof)}
                            >
                              <IconifyIcon icon="bx:show" /> Preview
                            </Button>
                            {proof.status === 'PENDING' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline-success"
                                  onClick={() => handleAction('APPROVED', proof.id)}
                                >
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() => handleAction('REJECTED', proof.id)}
                                >
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
          {!fetching && proofs.length > 0 && totalPages > 1 && (
            <div className="mt-3">
              <Pagination
                currentPage={currentPage + 1}
                totalPages={totalPages}
                onPageChange={(p) => setCurrentPage(p - 1)}
              />
            </div>
          )}
        </div>
      </Col>
    </Row>
  )
}

export default AdProofList
