"use client";

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table } from 'react-bootstrap'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import FilterButton from '@/components/FilterButton'
import SearchInput from '@/components/SearchInput'
import ConfirmModal from '@/components/ConfirmModal'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState, useCallback } from 'react'
import useAdSlots from '@/hooks/useAdSlots'
import AdSlotCard from './components/AdSlotCard'
import AdSlotCardShimmer from './components/AdSlotCardShimmer'
import AdSlotTableShimmer from './components/AdSlotTableShimmer'
import CreateAdSlotModal from './components/CreateAdSlotModal'
import UpdateAdSlotModal from './components/UpdateAdSlotModal'
import AdSlotDetailsModal from './components/AdSlotDetailsModal'
import FilterSummary from '@/components/FilterSummary'
import { AdSlotModel } from '@/types/ad-slot.model'
import { formatCurrency } from '@/types/utils'
import { currency } from '@/context/constants'

const AdSlotList = () => {
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type')
  const userIdParam = searchParams.get('userId')
  const userNameParam = searchParams.get('userName')
  const locationIdParam = searchParams.get('locationId')
  const locationNameParam = searchParams.get('locationName')

  const {
    adSlots,
    fetching,
    loading,
    getAdSlots,
    deleteAdSlot,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
    success,
    setSuccess,
  } = useAdSlots({
    ...(typeParam ? { type: typeParam } : {}),
    ...(userIdParam ? { userId: Number(userIdParam) } : {}),
    ...(locationIdParam ? { locationId: Number(locationIdParam) } : {})
  } as any)

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showUpdateModal, setShowUpdateModal] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState<AdSlotModel | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)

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
    if (userIdParam) {
      setFilter((prev) => ({ ...prev, userId: Number(userIdParam) }))
    } else {
      setFilter((prev) => {
        const newFilter = { ...prev }
        delete newFilter.userId
        return newFilter
      })
    }
  }, [userIdParam, setFilter])

  useEffect(() => {
    if (locationIdParam) {
      setFilter((prev) => ({ ...prev, locationId: Number(locationIdParam) }))
    } else {
      setFilter((prev) => {
        const newFilter = { ...prev }
        delete newFilter.locationId
        return newFilter
      })
    }
  }, [locationIdParam, setFilter])

  useEffect(() => {
    getAdSlots()
  }, [getAdSlots, filter])

  useEffect(() => {
    if (success) {
      getAdSlots()
      setSuccess(false)
      setShowCreateModal(false)
      setShowUpdateModal(false)
    }
  }, [success, getAdSlots, setSuccess])

  const getPageTitle = () => {
    if (userNameParam) return `All Slots for ${userNameParam}`
    if (locationNameParam) return `All Ad Slots for ${locationNameParam}`
    if (typeParam === 'BILLBOARD') return 'Billboard Ad Slots'
    if (typeParam === 'SCREEN') return 'Digital Screen Ad Slots'
    if (typeParam === 'WALL') return 'Wall Ad Slots'
    if (typeParam === 'VEHICLE') return 'Vehicle Ad Slots'
    return 'All Ads Slots'
  }

  const handleViewSlot = (slot: AdSlotModel) => {
    setSelectedSlot(slot)
    setShowDetailsModal(true)
  }

  const handleEditSlot = (slot: AdSlotModel) => {
    setSelectedSlot(slot)
    setShowUpdateModal(true)
  }

  const handleDeleteClick = useCallback((id: number) => {
    setDeleteId(id)
    setShowConfirm(true)
  }, [])

  const executeDelete = async () => {
    if (deleteId != null) {
      await deleteAdSlot(deleteId)
      setShowConfirm(false)
      setDeleteId(null)
    }
  }

  const getPlatformIcon = (platform?: string | null) => {
    if (!platform) return 'solar:monitor-bold-duotone';
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return 'bxl:instagram';
    if (platformLower.includes('facebook')) return 'bxl:facebook';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return 'bxl:twitter';
    if (platformLower.includes('tiktok')) return 'bxl:tiktok';
    if (platformLower.includes('youtube')) return 'bxl:youtube';
    if (platformLower.includes('linkedin')) return 'bxl:linkedin';
    if (platformLower.includes('snapchat')) return 'bxl:snapchat';
    if (platformLower.includes('radio')) return 'solar:radio-bold-duotone';
    if (platformLower.includes('tv') || platformLower.includes('television')) return 'solar:tv-bold-duotone';
    if (platformLower.includes('media') || platformLower.includes('house')) return 'solar:newspaper-bold-duotone';
    return 'solar:monitor-bold-duotone';
  };

  const getPlatformColor = (platform?: string | null) => {
    if (!platform) return '#6c757d';
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return '#E4405F';
    if (platformLower.includes('facebook')) return '#1877F2';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return '#1DA1F2';
    if (platformLower.includes('tiktok')) return '#000000';
    if (platformLower.includes('youtube')) return '#FF0000';
    if (platformLower.includes('linkedin')) return '#0A66C2';
    if (platformLower.includes('snapchat')) return '#FFFC00';
    if (platformLower.includes('radio')) return '#ff6c2f';
    if (platformLower.includes('tv') || platformLower.includes('television')) return '#ff6c2f';
    if (platformLower.includes('media') || platformLower.includes('house')) return '#ff6c2f';
    return '#6c757d';
  };

  const formatAudience = (audience: string | number): string => {
    const num = typeof audience === 'string' ? parseFloat(audience.replace(/[^0-9.]/g, '')) : audience;
    if (isNaN(num)) return audience.toString();

    if (num >= 1000000) {
      const millions = num / 1000000;
      return millions % 1 === 0 ? `${millions.toFixed(0)}M` : `${millions.toFixed(1)}M`;
    } else if (num >= 1000) {
      const thousands = num / 1000;
      return thousands % 1 === 0 ? `${thousands.toFixed(0)}k` : `${thousands.toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <Row>
      <CreateAdSlotModal
        show={showCreateModal}
        onHide={() => setShowCreateModal(false)}
        onSuccess={() => getAdSlots()}
        type={typeParam}
        locationId={locationIdParam ? Number(locationIdParam) : undefined}
      />

      <UpdateAdSlotModal
        show={showUpdateModal}
        slot={selectedSlot}
        onHide={() => {
          setShowUpdateModal(false)
          setSelectedSlot(null)
        }}
        onSuccess={() => getAdSlots()}
      />

      <AdSlotDetailsModal
        show={showDetailsModal}
        slot={selectedSlot}
        onHide={() => {
          setShowDetailsModal(false)
          setSelectedSlot(null)
        }}
      />

      <ConfirmModal
        show={showConfirm}
        title="Delete Ad Slot?"
        message="Are you sure you want to delete this ad slot? This action cannot be undone."
        loading={loading}
        onConfirm={executeDelete}
        onCancel={() => {
          setShowConfirm(false)
          setDeleteId(null)
        }}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">{getPageTitle()}</CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search slots..."
                value={search}
                onChange={(val) => {
                  setSearch(val)
                  setCurrentPage(0)
                }}
                onSearch={() => getAdSlots()}
              />

              <FilterButton
                title="Platform"
                options={[
                  { label: 'All', value: '' },
                  { label: 'Instagram', value: 'Instagram' },
                  { label: 'Facebook', value: 'Facebook' },
                  { label: 'Twitter', value: 'Twitter' },
                  { label: 'TikTok', value: 'TikTok' },
                ]}
                onSelect={(v) => {
                  setFilter((prev) => ({ ...prev, platform: v.toString() }))
                  setCurrentPage(0)
                  getAdSlots()
                }}
              />

              <FilterButton
                title="Partner Type"
                options={[
                  { label: 'All', value: '' },
                  { label: 'Influencer', value: 'INFLUENCER' },
                  { label: 'Advertiser', value: 'ADVERTISER' },
                ]}
                onSelect={(v) => {
                  setFilter((prev) => ({ ...prev, partnerType: v.toString() }))
                  setCurrentPage(0)
                  getAdSlots()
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

              <Button
                size="sm"
                onClick={() => setShowCreateModal(true)}
                style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
              >
                <IconifyIcon icon="bx:plus" /> Create Slot
              </Button>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && (viewMode === 'grid' ? <AdSlotCardShimmer /> : <AdSlotTableShimmer />)}

          {!fetching && adSlots.length === 0 && (
            <EmptyState title="Ads Slots" message="No ad slots found" />
          )}

          {!fetching && adSlots.length > 0 && (
            <>
              {viewMode === 'grid' ? (
                <div className="row g-3">
                  {adSlots.map((item) => (
                    <div key={item.id} className="col-md-6 col-xl-4 d-flex">
                      <AdSlotCard
                        slot={item}
                        onView={handleViewSlot}
                        onEdit={handleEditSlot}
                        onDelete={handleDeleteClick}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <Card className="shadow-sm">
                  <div className="table-responsive">
                    <Table className="align-middle mb-0 table-hover table-centered">
                      <thead className="bg-light-subtle">
                        <tr>
                          <th>Title</th>
                          <th>Platform</th>
                          <th>Content Type</th>
                          <th>Partner Type</th>
                          <th>Price</th>
                          <th>Duration</th>
                          <th>Audience</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {adSlots.map((item) => {
                          // Handle platforms as array
                          const platformArray = Array.isArray(item.platforms)
                            ? item.platforms
                            : (item.platforms ? [item.platforms] : []);

                          // Get first 2 platforms for icon display
                          const displayPlatforms = platformArray.slice(0, 2);

                          // Display platform text
                          const displayPlatformText = platformArray.length > 0
                            ? platformArray.length > 1 ? `${platformArray[0]} +${platformArray.length - 1}` : platformArray[0]
                            : 'N/A';

                          // Handle contentTypes as array
                          const contentTypeValue = Array.isArray(item.contentTypes)
                            ? (item.contentTypes.length > 0 ? item.contentTypes.join(', ') : 'N/A')
                            : item.contentTypes || 'N/A';

                          return (
                            <tr key={item.id}>
                              <td className="fw-medium text-dark">{item.title}</td>
                              <td className="fw-medium">
                                <div className="d-flex align-items-center gap-2">
                                  {displayPlatforms.length > 0 ? (
                                    displayPlatforms.map((platform, index) => (
                                      <IconifyIcon
                                        key={index}
                                        icon={getPlatformIcon(platform)}
                                        className="fs-18"
                                        style={{ color: getPlatformColor(platform) }}
                                      />
                                    ))
                                  ) : (
                                    <IconifyIcon
                                      icon="bx:link"
                                      className="fs-18"
                                      style={{ color: '#6c757d' }}
                                    />
                                  )}
                                  <span>{displayPlatformText}</span>
                                </div>
                              </td>
                              <td>{contentTypeValue}</td>
                              <td>
                                <span className="badge bg-secondary-subtle text-secondary">
                                  {item.partnerType.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}
                                </span>
                              </td>
                              <td>{formatCurrency(Number(item.price))}</td>
                              <td>{item.duration}</td>
                              <td>{item.audienceSize}</td>
                              <td>
                                <span className={`badge bg-${item.isActive ? 'success' : 'secondary'}-subtle text-${item.isActive ? 'success' : 'secondary'}`}>
                                  {item.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td>
                                <div className="d-flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="light"
                                    onClick={() => handleViewSlot(item)}
                                    title="View Details"
                                  >
                                    <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="soft-primary"
                                    onClick={() => handleEditSlot(item)}
                                    title="Update"
                                  >
                                    <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="soft-danger"
                                    onClick={() => handleDeleteClick(item.id)}
                                    title="Delete"
                                  >
                                    <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </Table>
                  </div>
                </Card>
              )}
            </>
          )}

          {!fetching && adSlots.length > 0 && totalPages > 1 && (
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={(p) => {
                setCurrentPage(p - 1)
                getAdSlots()
              }}
            />
          )}
        </div>
      </Col>
    </Row>
  )
}

export default AdSlotList
