"use client";

import React, { useEffect, useState, useMemo } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, CardBody, CardTitle, Col, Row, Button, ButtonGroup, Table, Badge } from 'react-bootstrap'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import FilterButton from '@/components/FilterButton'
import SearchInput from '@/components/SearchInput'
import ConfirmModal from '@/components/ConfirmModal'
import { useSearchParams, useRouter } from 'next/navigation'
import useAdPlacements from '@/hooks/useAdPlacements'
import { useAuthStore } from '@/store/auth.store'
import AdPlacementCard from './components/AdPlacementCard'
import AdPlacementCardShimmer from './components/AdPlacementCardShimmer'
import AdPlacementTableShimmer from './components/AdPlacementTableShimmer'
import CreateAdPlacementModal from './components/CreateAdPlacementModal'
import UploadProofForPlacementModal from './components/UploadProofForPlacementModal'
import RejectPlacementModal from './components/RejectPlacementModal'
import FilterSummary from '@/components/FilterSummary'
import { formatCurrency } from '@/types/utils'
import { currency } from '@/context/constants'

interface CampaignGroupProps {
  group: { campaign: any; placements: any[] };
  onAccept?: (id: number) => void;
  onReject?: (id: number) => void;
  onComplete?: (id: number) => void;
  onView: (id: number) => void;
  onUploadProof?: (id: number) => void;
}

const CampaignGroupSection = ({
  group,
  onAccept,
  onReject,
  onComplete,
  onView,
  onUploadProof,
}: CampaignGroupProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const { campaign, placements } = group;

  const totalAmount = placements.reduce((sum: number, p: any) => sum + Number(p.amount), 0);

  return (
    <Card className="border-0 shadow-sm mb-3 overflow-hidden" style={{ borderRadius: '12px' }}>
      <CardHeader 
        className="d-flex align-items-center justify-content-between p-3 cursor-pointer bg-light-subtle" 
        onClick={() => setIsOpen(!isOpen)}
        style={{ borderBottom: isOpen ? '1px solid rgba(0,0,0,0.08)' : 'none' }}
      >
        <div className="d-flex align-items-center gap-3">
          <div 
            className="rounded-circle d-flex align-items-center justify-content-center text-primary"
            style={{ 
              width: '40px', 
              height: '40px', 
              backgroundColor: 'rgba(0, 51, 128, 0.08)',
              transition: 'transform 0.2s ease',
              transform: isOpen ? 'rotate(90deg)' : 'none'
            }}
          >
            <IconifyIcon icon="solar:alt-arrow-right-bold" className="fs-16" />
          </div>
          <div>
            <h5 className="mb-1 text-dark fw-bold d-flex align-items-center gap-2">
              Campaign: {campaign.reference || `#${campaign.id}`}
              <Badge style={{ backgroundColor: '#003380', color: '#fff', fontSize: '11px' }}>
                {placements.length} {placements.length === 1 ? 'Placement' : 'Placements'}
              </Badge>
            </h5>
            <small className="text-muted">
              Advertiser: <span className="fw-medium text-dark">{campaign.advertiser?.name || 'N/A'}</span>
            </small>
          </div>
        </div>

        <div className="d-flex align-items-center gap-4">
          <div className="text-end">
            <small className="text-muted d-block" style={{ fontSize: '11px' }}>Total Amount</small>
            <span className="fw-bold text-success fs-15">{formatCurrency(totalAmount)}</span>
          </div>
          <Badge bg={campaign.status === 'ACTIVE' ? 'success' : 'warning'} className="px-2 py-1">
            {campaign.status || 'PENDING'}
          </Badge>
        </div>
      </CardHeader>

      {isOpen && (
        <CardBody className="p-3 bg-white">
          <div className="row g-3">
            {placements.map((placement: any) => (
              <div key={placement.id} className="col-md-6 col-xl-4 d-flex">
                <AdPlacementCard
                  placement={placement}
                  onAccept={onAccept}
                  onReject={onReject}
                  onComplete={onComplete}
                  onView={onView}
                  onUploadProof={onUploadProof}
                />
              </div>
            ))}
          </div>
        </CardBody>
      )}
    </Card>
  );
};

const AdPlacementList = () => {
  const user = useAuthStore((s) => s.user);
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type')
  const campaignIdParam = searchParams.get('campaignId')
  const adSlotIdParam = searchParams.get('adSlotId')

  const initialFilter = useMemo(() => ({
    ...(typeParam ? { type: typeParam } : {}),
    ...(campaignIdParam ? { campaignOrderId: Number(campaignIdParam) } : {}),
    ...(adSlotIdParam ? { adSlotId: Number(adSlotIdParam) } : {})
  }), [typeParam, campaignIdParam, adSlotIdParam]);

  const {
    adPlacements,
    fetching,
    loading,
    getAdPlacements,
    acceptPlacement,
    rejectPlacement,
    completePlacement,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
    success,
    setSuccess,
  } = useAdPlacements(initialFilter as any)

  const router = useRouter()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showUploadProofModal, setShowUploadProofModal] = useState(false)
  const [selectedPlacementId, setSelectedPlacementId] = useState<number | null>(null)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectPlacementId, setRejectPlacementId] = useState<number | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [confirmAction, setConfirmAction] = useState<{ type: string; id: number } | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const groupedPlacements = useMemo(() => {
    const groups: { [key: number]: { campaign: any; placements: any[] } } = {}
    const ungrouped: any[] = []

    adPlacements.forEach((item) => {
      const campaign = (item as any).campaign || (item as any).campaignOrder || (item as any).adCampaign;
      if (campaign && campaign.id) {
        if (!groups[campaign.id]) {
          groups[campaign.id] = {
            campaign,
            placements: []
          }
        }
        groups[campaign.id].placements.push(item)
      } else {
        ungrouped.push(item)
      }
    })

    return {
      grouped: Object.values(groups),
      ungrouped
    }
  }, [adPlacements])

  useEffect(() => {
    if (typeParam) {
      setFilter((prev) => ({ ...prev, type: typeParam }))
    } else {
      setFilter((prev) => {
        const newFilter = { ...prev }
        delete newFilter.type
        return newFilter
      })
    }
  }, [typeParam, setFilter])

  useEffect(() => {
    if (campaignIdParam) {
      setFilter((prev) => ({ ...prev, campaignOrderId: Number(campaignIdParam) }))
    } else {
      setFilter((prev) => {
        const newFilter = { ...prev }
        delete newFilter.campaignOrderId
        return newFilter
      })
    }
  }, [campaignIdParam, setFilter])

  useEffect(() => {
    if (adSlotIdParam) {
      setFilter((prev) => ({ ...prev, adSlotId: Number(adSlotIdParam) }))
    } else {
      setFilter((prev) => {
        const newFilter = { ...prev }
        delete newFilter.adSlotId
        return newFilter
      })
    }
  }, [adSlotIdParam, setFilter])

  useEffect(() => {
    getAdPlacements()
  }, [getAdPlacements, filter])

  useEffect(() => {
    if (success) {
      getAdPlacements()
      setSuccess(false)
      setShowCreateModal(false)
    }
  }, [success, getAdPlacements, setSuccess])

  const getPageTitle = () => {
    if (typeParam === 'BILLBOARD') return 'Billboard Ad Placements'
    if (typeParam === 'SCREEN') return 'Digital Screen Ad Placements'
    if (typeParam === 'WALL') return 'Wall Ad Placements'
    if (typeParam === 'VEHICLE') return 'Vehicle Ad Placements'
    return 'All Ads Placements'
  }

  const handleAction = (type: string, id: number) => {
    if (type === 'reject') {
      setRejectPlacementId(id)
      setShowRejectModal(true)
    } else {
      setConfirmAction({ type, id })
      setShowConfirm(true)
    }
  }

  const executeAction = async () => {
    if (!confirmAction) return
    const { type, id } = confirmAction
    if (type === 'accept') await acceptPlacement(id)
    else if (type === 'complete') await completePlacement(id)
    setShowConfirm(false)
    setConfirmAction(null)
  }

  const handleRejectConfirm = async (reason: string) => {
    if (!rejectPlacementId) return
    try {
      await rejectPlacement(rejectPlacementId, reason)
      await getAdPlacements()
      setShowRejectModal(false)
      setRejectPlacementId(null)
    } catch (error) {
      console.error('Reject failed:', error)
    }
  }

  const handleUploadProof = (placementId: number) => {
    setSelectedPlacementId(placementId)
    setShowUploadProofModal(true)
  }

  return (
    <Row>
      <CreateAdPlacementModal
        show={showCreateModal}
        onHide={() => setShowCreateModal(false)}
      />

      <UploadProofForPlacementModal
        show={showUploadProofModal}
        placementId={selectedPlacementId}
        onHide={() => {
          setShowUploadProofModal(false)
          setSelectedPlacementId(null)
        }}
        onSuccess={() => {
          // Refresh the placements list after successful upload
          getAdPlacements()
        }}
      />

      <RejectPlacementModal
        show={showRejectModal}
        placementId={rejectPlacementId}
        onHide={() => {
          setShowRejectModal(false)
          setRejectPlacementId(null)
        }}
        onConfirm={handleRejectConfirm}
        loading={loading}
      />

      <ConfirmModal
        show={showConfirm}
        title={`${confirmAction?.type?.toUpperCase()} Placement?`}
        message={`Are you sure you want to ${confirmAction?.type} this ad placement?`}
        loading={loading}
        onConfirm={executeAction}
        onCancel={() => setShowConfirm(false)}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">{getPageTitle()}</CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search placements..."
                value={search}
                onChange={(val) => {
                  setSearch(val)
                  setCurrentPage(0)
                }}
                onSearch={() => getAdPlacements()}
              />

              <FilterButton
                title="Status"
                options={[
                  { label: 'All', value: '' },
                  { label: 'Requested', value: 'REQUESTED' },
                  { label: 'Pending', value: 'PENDING' },
                  { label: 'Accepted', value: 'ACCEPTED' },
                  { label: 'Rejected', value: 'REJECTED' },
                  { label: 'Completed', value: 'COMPLETED' },
                ]}
                onSelect={(v) => {
                  setFilter((prev) => ({ ...prev, status: v.toString() }))
                  setCurrentPage(0)
                  getAdPlacements()
                }}
              />

              <FilterButton
                title="Platform"
                options={[
                  { label: 'All', value: '' },
                  { label: 'Instagram', value: 'Instagram' },
                  { label: 'Facebook', value: 'Facebook' },
                  { label: 'Twitter', value: 'Twitter' },
                  { label: 'TikTok', value: 'TikTok' },
                  { label: 'YouTube', value: 'YouTube' },
                ]}
                onSelect={(v) => {
                  setFilter((prev) => ({ ...prev, platform: v.toString() }));
                  setCurrentPage(0);
                  getAdPlacements();
                }}
              />

              <ButtonGroup aria-label="View mode">
                <Button
                  size="sm"
                  variant="light"
                  className={viewMode === 'list' ? 'btn-view-mode-list' : ''}
                  onClick={() => setViewMode('list')}
                >
                  List
                </Button>
                <Button
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  style={viewMode === 'grid' ? { backgroundColor: '#003380', borderColor: '#003380', color: '#fff' } : {}}
                >
                  Grid
                </Button>
              </ButtonGroup>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && (viewMode === 'grid' ? <AdPlacementCardShimmer /> : <AdPlacementTableShimmer />)}

          {!fetching && adPlacements.length === 0 && (
            <EmptyState title="Ads Placements" message="No ad placements found" />
          )}

          {!fetching && adPlacements.length > 0 && (
            <>
              {viewMode === 'grid' ? (
                <div>
                  {groupedPlacements.grouped.map((group) => (
                    <CampaignGroupSection
                      key={group.campaign.id}
                      group={group}
                      onAccept={user?.id !== group.campaign.advertiserId ? (id) => handleAction('accept', id) : undefined}
                      onReject={user?.id !== group.campaign.advertiserId ? (id) => handleAction('reject', id) : undefined}
                      onComplete={user?.id === group.campaign.advertiserId ? (id) => handleAction('complete', id) : undefined}
                      onView={(id) => router.push(`/ad-placements/${id}`)}
                      onUploadProof={user?.id !== group.campaign.advertiserId ? handleUploadProof : undefined}
                    />
                  ))}

                  {groupedPlacements.ungrouped.length > 0 && (
                    <div className="mt-4">
                      {groupedPlacements.grouped.length > 0 && (
                        <h5 className="mb-3 text-dark fw-bold">Single Ad Placements</h5>
                      )}
                      <div className="row g-2">
                        {groupedPlacements.ungrouped.map((item) => (
                          <div key={item.id} className="col-md-6 col-xl-4 d-flex">
                            <AdPlacementCard
                              placement={item}
                              onAccept={user?.id !== item.advertiserId ? (id) => handleAction('accept', id) : undefined}
                              onReject={user?.id !== item.advertiserId ? (id) => handleAction('reject', id) : undefined}
                              onComplete={user?.id === item.advertiserId ? (id) => handleAction('complete', id) : undefined}
                              onView={(id) => router.push(`/ad-placements/${id}`)}
                              onUploadProof={user?.id !== item.advertiserId ? handleUploadProof : undefined}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Card className="shadow-sm">
                  <div className="table-responsive">
                    <Table className="align-middle mb-0 table-hover table-centered">
                      <thead className="bg-light-subtle">
                        <tr>
                          <th>ID</th>
                          <th>Advertiser</th>
                          <th>Platform</th>
                          <th>Amount</th>
                          <th>Scheduled Date</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {groupedPlacements.grouped.map((group) => {
                          const { campaign, placements } = group;
                          const totalCampaignAmount = placements.reduce((sum: number, p: any) => sum + Number(p.amount), 0);
                          return (
                            <React.Fragment key={campaign.id}>
                              <tr className="table-light">
                                <td colSpan={7} className="p-3 fw-bold bg-light-subtle">
                                  <div className="d-flex align-items-center justify-content-between">
                                    <span className="text-primary fs-14">
                                      <IconifyIcon icon="solar:clapperboard-edit-bold-duotone" className="me-2 fs-18 align-middle" />
                                      Campaign: {campaign.reference || `#${campaign.id}`} ({placements.length} {placements.length === 1 ? 'placement' : 'placements'})
                                    </span>
                                    <span className="text-success fs-14 fw-bold">
                                      Total: {formatCurrency(totalCampaignAmount)}
                                    </span>
                                  </div>
                                </td>
                              </tr>
                              {placements.map((item) => {
                                const statusVariant = item.status === 'ACCEPTED' ? 'success' :
                                  item.status === 'PENDING' || item.status === 'REQUESTED' ? 'warning' :
                                    item.status === 'REJECTED' ? 'danger' :
                                      item.status === 'COMPLETED' ? 'primary' : 'secondary';
                                return (
                                  <tr key={item.id}>
                                    <td className="fw-medium">#{item.id}</td>
                                    <td>
                                      {item.advertiser ? (
                                        <div>
                                          <div className="fw-medium">{item.advertiser.name}</div>
                                          <small className="text-muted">{item.advertiser.emailAddress}</small>
                                        </div>
                                      ) : '-'}
                                    </td>
                                    <td>{item.adSlot?.platforms?.join(', ') || '-'}</td>
                                    <td>{formatCurrency(Number(item.amount))}</td>
                                    <td>{new Date(item.scheduledDate).toLocaleDateString()}</td>
                                    <td>
                                      <Badge bg={statusVariant} className={item.status === 'PENDING' || item.status === 'REQUESTED' ? 'text-dark' : ''}>
                                        {item.status}
                                      </Badge>
                                    </td>
                                    <td>
                                      <div className="d-flex gap-2">
                                        {(item.status === 'PENDING' || item.status === 'REQUESTED') && user?.id !== item.advertiserId && (
                                          <>
                                            <Button
                                              size="sm"
                                              variant="outline-success"
                                              onClick={() => handleAction('accept', item.id)}
                                            >
                                              Accept
                                            </Button>
                                            <Button
                                              size="sm"
                                              variant="outline-danger"
                                              onClick={() => handleAction('reject', item.id)}
                                            >
                                              Reject
                                            </Button>
                                          </>
                                        )}
                                        {item.status === 'ACCEPTED' && user?.id === item.advertiserId && (
                                          <Button
                                            size="sm"
                                            variant="outline-primary"
                                            onClick={() => handleAction('complete', item.id)}
                                          >
                                            Complete
                                          </Button>
                                        )}
                                        {item.status === 'ACCEPTED' && user?.id !== item.advertiserId && (
                                          <Button
                                            size="sm"
                                            variant="outline-info"
                                            onClick={() => handleUploadProof(item.id)}
                                          >
                                            Upload Proof
                                          </Button>
                                        )}
                                        <Button
                                          size="sm"
                                          variant="outline-dark"
                                          onClick={() => router.push(`/ad-placements/${item.id}`)}
                                        >
                                          View
                                        </Button>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </React.Fragment>
                          );
                        })}
                        {groupedPlacements.ungrouped.length > 0 && (
                          <>
                            {groupedPlacements.grouped.length > 0 && (
                              <tr className="table-light">
                                <td colSpan={7} className="p-3 fw-bold bg-light-subtle text-dark">
                                  Single Ad Placements ({groupedPlacements.ungrouped.length})
                                </td>
                              </tr>
                            )}
                            {groupedPlacements.ungrouped.map((item) => {
                              const statusVariant = item.status === 'ACCEPTED' ? 'success' :
                                item.status === 'PENDING' || item.status === 'REQUESTED' ? 'warning' :
                                  item.status === 'REJECTED' ? 'danger' :
                                    item.status === 'COMPLETED' ? 'primary' : 'secondary';
                              return (
                                <tr key={item.id}>
                                  <td className="fw-medium">#{item.id}</td>
                                  <td>
                                    {item.advertiser ? (
                                      <div>
                                        <div className="fw-medium">{item.advertiser.name}</div>
                                        <small className="text-muted">{item.advertiser.emailAddress}</small>
                                      </div>
                                    ) : '-'}
                                  </td>
                                  <td>{item.adSlot?.platforms?.join(', ') || '-'}</td>
                                  <td>{formatCurrency(Number(item.amount))}</td>
                                  <td>{new Date(item.scheduledDate).toLocaleDateString()}</td>
                                  <td>
                                    <Badge bg={statusVariant} className={item.status === 'PENDING' || item.status === 'REQUESTED' ? 'text-dark' : ''}>
                                      {item.status}
                                    </Badge>
                                  </td>
                                  <td>
                                    <div className="d-flex gap-2">
                                      {(item.status === 'PENDING' || item.status === 'REQUESTED') && user?.id !== item.advertiserId && (
                                        <>
                                          <Button
                                            size="sm"
                                            variant="outline-success"
                                            onClick={() => handleAction('accept', item.id)}
                                          >
                                            Accept
                                          </Button>
                                          <Button
                                            size="sm"
                                            variant="outline-danger"
                                            onClick={() => handleAction('reject', item.id)}
                                          >
                                            Reject
                                          </Button>
                                        </>
                                      )}
                                      {item.status === 'ACCEPTED' && user?.id === item.advertiserId && (
                                        <Button
                                          size="sm"
                                          variant="outline-primary"
                                          onClick={() => handleAction('complete', item.id)}
                                        >
                                          Complete
                                        </Button>
                                      )}
                                      {item.status === 'ACCEPTED' && user?.id !== item.advertiserId && (
                                        <Button
                                          size="sm"
                                          variant="outline-info"
                                          onClick={() => handleUploadProof(item.id)}
                                        >
                                          Upload Proof
                                        </Button>
                                      )}
                                      <Button
                                        size="sm"
                                        variant="outline-dark"
                                        onClick={() => router.push(`/ad-placements/${item.id}`)}
                                      >
                                        View
                                      </Button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </>
                        )}
                      </tbody>
                    </Table>
                  </div>
                </Card>
              )}
            </>
          )}

          {!fetching && adPlacements.length > 0 && totalPages > 1 && (
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={(p) => {
                setCurrentPage(p - 1)
                getAdPlacements()
              }}
            />
          )}
        </div>
      </Col>
    </Row>
  )
}

export default AdPlacementList
