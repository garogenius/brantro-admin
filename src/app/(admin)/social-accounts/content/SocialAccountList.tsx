"use client";

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table, Badge } from 'react-bootstrap'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import SearchInput from '@/components/SearchInput'
import { useEffect, useState, useCallback } from 'react'
import useSocialAccounts from '@/hooks/useSocialAccounts'
import SocialAccountCard from './components/SocialAccountCard'
import SocialAccountCardShimmer from './components/SocialAccountCardShimmer'
import SocialAccountTableShimmer from './components/SocialAccountTableShimmer'
import SocialAccountModal from './components/SocialAccountModal'
import ConfirmModal from '@/components/ConfirmModal'
import { SocialAccount } from '@/types/social-account.model'

const SocialAccountList = () => {
  const {
    socialAccounts,
    fetching,
    loading,
    getSocialAccounts,
    addSocialAccount,
    updateSocialAccount,
    deleteSocialAccount,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    control,
    reset,
    success,
    setSuccess,
    setSocialAccount,
  } = useSocialAccounts()

  const [showModal, setShowModal] = useState(false)
  const [editingAccount, setEditingAccount] = useState<SocialAccount | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showConfirm, setShowConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  useEffect(() => {
    getSocialAccounts()
  }, [getSocialAccounts])

  useEffect(() => {
    if (success) {
      setShowModal(false)
      getSocialAccounts()
      setSuccess(false)
    }
  }, [success, getSocialAccounts, setSuccess])

  const handleAddClick = () => {
    setEditingAccount(null)
    setSocialAccount(undefined)
    reset({
      platform: "",
      handle: "",
      profileUrl: "",
      followers: 0,
      isPrimary: false,
      isActive: true,
    })
    setShowModal(true)
  }

  const handleEditClick = useCallback(
    (account: SocialAccount) => {
      setEditingAccount(account)
      setSocialAccount(account)
      reset({
        platform: account.platform || "",
        handle: account.handle || "",
        profileUrl: account.profileUrl || "",
        followers: account.followers || 0,
        isPrimary: account.isPrimary || false,
        isActive: account.isActive !== undefined ? account.isActive : true,
      })
      setShowModal(true)
    },
    [reset, setSocialAccount]
  )

  const handlePageChange = (page: number) => {
    setCurrentPage(page - 1)
  }

  const handleDeleteClick = useCallback((id: number) => {
    setDeleteId(id)
    setShowConfirm(true)
  }, [])

  const executeDelete = async () => {
    if (deleteId != null) {
      await deleteSocialAccount(deleteId)
      setShowConfirm(false)
      setDeleteId(null)
    }
  }

  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return 'bxl:instagram';
    if (platformLower.includes('facebook')) return 'bxl:facebook';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return 'bxl:twitter';
    if (platformLower.includes('tiktok')) return 'bxl:tiktok';
    if (platformLower.includes('youtube')) return 'bxl:youtube';
    if (platformLower.includes('linkedin')) return 'bxl:linkedin';
    return 'bx:link';
  };

  const getPlatformColor = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('instagram')) return '#E4405F';
    if (platformLower.includes('facebook')) return '#1877F2';
    if (platformLower.includes('twitter') || platformLower.includes('x')) return '#1DA1F2';
    if (platformLower.includes('tiktok')) return '#000000';
    if (platformLower.includes('youtube')) return '#FF0000';
    if (platformLower.includes('linkedin')) return '#0A66C2';
    return '#6c757d';
  };

  const formatFollowers = (count: number): string => {
    if (count >= 1000000) {
      const millions = count / 1000000;
      return millions % 1 === 0 ? `${millions.toFixed(0)}M` : `${millions.toFixed(1)}M`;
    } else if (count >= 1000) {
      const thousands = count / 1000;
      return thousands % 1 === 0 ? `${thousands.toFixed(0)}k` : `${thousands.toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <Row>
      <ConfirmModal
        show={showConfirm}
        title="Delete Social Account?"
        message="Are you sure you want to delete this social account? This action cannot be undone."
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
            <CardTitle as="h4" className="mb-0">All Social Accounts</CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search social accounts..."
                value={search}
                onChange={(val) => {
                  setSearch(val)
                  setCurrentPage(0)
                }}
                onSearch={() => getSocialAccounts()}
              />

              <ButtonGroup aria-label="View mode">
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'light'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  List
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'light'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </Button>
              </ButtonGroup>

              <Button size="sm" variant="primary" onClick={handleAddClick}>
                <IconifyIcon icon="solar:add-square-bold-duotone" className="me-1" />
                Add Social Account
              </Button>
            </div>
          </CardHeader>
        </Card>

        <div className="mt-3">
          {fetching && (viewMode === 'grid' ? <SocialAccountCardShimmer /> : <SocialAccountTableShimmer />)}

          {!fetching && socialAccounts.length === 0 && (
            <EmptyState title="Social Accounts" message="No social accounts found" />
          )}

          {!fetching && socialAccounts.length > 0 && (
            <>
              {viewMode === 'grid' ? (
                <div className="row g-3">
                  {socialAccounts.map((item) => (
                    <div key={item.id} className="col-md-6 col-xl-4 d-flex">
                      <SocialAccountCard
                        socialAccount={item}
                        onEdit={handleEditClick}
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
                          <th>Platform</th>
                          <th>Handle</th>
                          <th>Followers</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {socialAccounts.map((item) => {
                          const platformIcon = getPlatformIcon(item.platform);
                          const platformColor = getPlatformColor(item.platform);
                          return (
                            <tr key={item.id}>
                              <td>
                                <div className="d-flex align-items-center gap-2">
                                  <IconifyIcon
                                    icon={platformIcon}
                                    className="fs-20"
                                    style={{ color: platformColor }}
                                  />
                                  <span className="fw-medium">{item.platform}</span>
                                </div>
                              </td>
                              <td>{item.handle}</td>
                              <td>
                                <span
                                  className="fw-semibold"
                                  style={{ color: "#ff6c2f" }}
                                >
                                  {formatFollowers(item.followers)}
                                </span>
                              </td>
                              <td>
                                <div className="d-flex flex-wrap gap-1">
                                  {item.isPrimary && (
                                    <Badge bg="primary">Primary</Badge>
                                  )}
                                  <Badge bg={item.isActive ? 'success' : 'secondary'}>
                                    {item.isActive ? 'Active' : 'Inactive'}
                                  </Badge>
                                </div>
                              </td>
                              <td>
                                <div className="d-flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="soft-primary"
                                    onClick={() => handleEditClick(item)}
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

          {!fetching && socialAccounts.length > 0 && totalPages > 1 && (
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </Col>

      {/* Add/Update Modal */}
      <SocialAccountModal
        show={showModal}
        isEditing={!!editingAccount}
        onHide={() => setShowModal(false)}
        onSubmit={editingAccount ? updateSocialAccount(editingAccount.id) : addSocialAccount}
        loading={loading}
        control={control}
      />
    </Row>
  )
}

export default SocialAccountList

