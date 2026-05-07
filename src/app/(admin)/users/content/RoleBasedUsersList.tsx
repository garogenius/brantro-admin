"use client";

import { useEffect, useState } from 'react'
import { Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Row, Spinner, ButtonGroup, Button, Table } from 'react-bootstrap'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import useUsers from '@/hooks/useUsers'
import Pagination from '@/components/Pagination'
import SearchInput from '@/components/SearchInput'
import FilterButton from '@/components/FilterButton'
import FilterSummary from '@/components/FilterSummary'
import UsersTableShimmer from './components/UsersTableShimmer'
import UsersGridShimmer from './components/UsersGridShimmer'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth.store'
import EditUserModal from './components/EditUserModal'
import UserCard from '@/app/(admin)/users/content/components/UserCard'
import ConfirmModal from '@/components/modals/ConfirmModal'
import { getRandomAvatar } from '@/utils/avatar'
import { formatUrl } from '@/types/utils'

// Role mapping from URL to API role value
const ROLE_MAP: Record<string, string> = {
  'influencer': 'INFLUENCER',
  'artist': 'ARTIST',
  'radio-station': 'RADIO_STATION',
  'tv-station': 'TV_STATION',
  'media-house': 'MEDIA_HOUSE',
  'advertiser': 'ADVERTISER',
  'host': 'HOST',
  'producer': 'PRODUCER',
  'talent-manager': 'TALENT_MANAGER',
  'ugc-creator': 'CREATOR',
};

// Role display names
const ROLE_DISPLAY_NAMES: Record<string, string> = {
  'influencer': 'Influencer',
  'artist': 'Artist',
  'radio-station': 'Radio Station',
  'tv-station': 'TV Station',
  'media-house': 'Media House',
  'advertiser': 'Advertiser',
  'host': 'Host',
  'producer': 'Producer',
  'talent-manager': 'Talent Manager',
  'ugc-creator': 'UGC Creator',
};

interface RoleBasedUsersListProps {
  roleKey: string;
}

const RoleBasedUsersList = ({ roleKey }: RoleBasedUsersListProps) => {
  const roleFilter = ROLE_MAP[roleKey] || '';
  const roleDisplayName = ROLE_DISPLAY_NAMES[roleKey] || 'Users';

  const { user: currentUser } = useAuthStore()
  const isTalentManager = currentUser?.role === 'TALENT_MANAGER'

  const initialFilter: Record<string, any> = roleFilter ? { role: roleFilter } : {}
  if (isTalentManager && currentUser?.id) {
    initialFilter.referredById = currentUser.id
  }

  const { users, analytics, fetching, loading, getUsers, updateUser, updateUserStatus, deleteUser, currentPage, totalPages, setCurrentPage, search, setSearch, filter, setFilter } = useUsers(initialFilter)
  const router = useRouter()

  const [operatingId, setOperatingId] = useState<number | null>(null)
  const [showEdit, setShowEdit] = useState(false)
  const [editUser, setEditUser] = useState<any | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid')
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  const displayedUsers = isTalentManager && currentUser?.id
    ? users.filter(u => u.referredById === currentUser.id)
    : users

  // Set role filter on mount and when roleKey changes
  useEffect(() => {
    if (roleFilter) {
      const newFilter: Record<string, any> = { role: roleFilter }
      if (isTalentManager && currentUser?.id) {
        newFilter.referredById = currentUser.id
      }
      setFilter(newFilter)
    }
  }, [roleFilter, isTalentManager, currentUser?.id, setFilter])

  useEffect(() => {
    getUsers()
  }, [currentPage, search, filter, getUsers])

  return (
    <>
      {/* Users - Grid/List */}
      <Row className="mt-3">
        <Col xl={12}>
          {viewMode === 'grid' ? (
            <>
              <Card className="border-0 shadow-sm mb-2">
                <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <CardTitle as="h4" className="mb-0">{roleDisplayName}</CardTitle>
                  <div className="d-flex flex-wrap gap-2 align-items-stretch ms-auto">
                    <SearchInput
                      placeholder="Search users..."
                      value={search}
                      onChange={(val) => {
                        setSearch(val)
                        setCurrentPage(0)
                      }}
                      onSearch={() => getUsers()}
                    />
                    <FilterButton
                      title="Status"
                      options={[
                        { label: 'All', value: '' },
                        { label: 'Active', value: 'ACTIVE' },
                        { label: 'Pending', value: 'PENDING' },
                        { label: 'InActive', value: 'INACTIVE' },
                      ]}
                      onSelect={(v) => {
                        setFilter({ ...filter, status: v.toString() })
                        setCurrentPage(0)
                        getUsers()
                      }}
                    />
                    <ButtonGroup aria-label="View mode">
                      <Button
                        size="sm"
                        variant="light"
                        className={(viewMode as string) === 'list' ? 'btn-view-mode-list' : ''}
                        onClick={() => setViewMode('list')}
                      >
                        List
                      </Button>
                      <Button
                        style={(viewMode as string) === 'grid' ? { backgroundColor: '#003380', borderColor: '#003380', color: '#fff' } : {}}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                      >
                        Grid
                      </Button>
                    </ButtonGroup>

                    {roleKey === 'influencer' && (
                      <Button
                        size="sm"
                        onClick={() => router.push('/users/influencer/upload')}
                        style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                      >
                        <IconifyIcon icon="bx:plus" className="me-1" />
                        Add Influencer
                      </Button>
                    )}

                    {roleKey === 'artist' && (
                      <Button
                        size="sm"
                        onClick={() => router.push('/users/artist/upload')}
                        style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                      >
                        <IconifyIcon icon="bx:plus" className="me-1" />
                        Add Artist
                      </Button>
                    )}
                  </div>
                </CardHeader>
              </Card>
              <FilterSummary filter={filter} />

              {fetching ? (
                <UsersGridShimmer />
              ) : (
                <div className="mt-3">
                  {displayedUsers.length === 0 ? (
                    <Card>
                      <CardBody className="text-center py-5">
                        <IconifyIcon icon="solar:users-group-two-rounded-bold-duotone" className="fs-48 text-muted mb-3" />
                        <p className="text-muted">No {roleDisplayName.toLowerCase()} found</p>
                      </CardBody>
                    </Card>
                  ) : (
                    <Row className="g-2">
                      {displayedUsers.map((u) => (
                        <Col key={u.id} xs={12} sm={6} md={3} xl={3}>
                          <UserCard
                            user={u}
                            onView={() => router.push(`/user/details?id=${u.id}`)}
                            onEdit={() => {
                              setEditUser(u)
                              setShowEdit(true)
                            }}
                            onDelete={() => {
                              setConfirmDeleteId(u.id)
                              setShowConfirm(true)
                            }}
                          />
                        </Col>
                      ))}
                    </Row>
                  )}
                </div>
              )}

              {!fetching && displayedUsers.length > 0 && (
                <div className="mt-3">
                  <Pagination currentPage={currentPage + 1} totalPages={totalPages} onPageChange={(p) => {
                    setCurrentPage(p - 1)
                    getUsers()
                  }} />
                </div>
              )}
            </>
          ) : (
            <Card>
              <div className="d-flex card-header flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-2">
                <CardTitle as={'h4'}>{roleDisplayName} List</CardTitle>
                <div className="d-flex flex-wrap gap-2 align-items-stretch">
                  <SearchInput
                    placeholder="Search users..."
                    value={search}
                    onChange={(val) => {
                      setSearch(val)
                      setCurrentPage(0)
                    }}
                    onSearch={() => getUsers()}
                  />
                  <FilterButton
                    title="Status"
                    options={[
                      { label: 'All', value: '' },
                      { label: 'Active', value: 'ACTIVE' },
                      { label: 'Pending', value: 'PENDING' },
                      { label: 'InActive', value: 'INACTIVE' },
                    ]}
                    onSelect={(v) => {
                      setFilter({ ...filter, status: v.toString() })
                      setCurrentPage(0)
                      getUsers()
                    }}
                  />
                  <ButtonGroup aria-label="View mode">
                    <Button
                      variant="light"
                      className={(viewMode as string) === 'list' ? 'btn-view-mode-list' : ''}
                      size="sm"
                      onClick={() => setViewMode('list')}
                    >
                      List
                    </Button>
                    <Button
                      style={(viewMode as string) === 'grid' ? { backgroundColor: '#003380', borderColor: '#003380', color: '#fff' } : {}}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      Grid
                    </Button>
                  </ButtonGroup>

                  {roleKey === 'influencer' && (
                    <Button
                      size="sm"
                      onClick={() => router.push('/users/influencer/upload')}
                      style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                    >
                      <IconifyIcon icon="bx:plus" className="me-1" />
                      Add Influencer
                    </Button>
                  )}

                  {roleKey === 'artist' && (
                    <Button
                      size="sm"
                      onClick={() => router.push('/users/artist/upload')}
                      style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                    >
                      <IconifyIcon icon="bx:plus" className="me-1" />
                      Add Artist
                    </Button>
                  )}
                </div>
              </div>

              <FilterSummary filter={filter} />

              {fetching ? (
                <UsersTableShimmer />
              ) : (
                <>
                  {displayedUsers.length === 0 ? (
                    <CardBody className="text-center py-5">
                      <IconifyIcon icon="solar:users-group-two-rounded-bold-duotone" className="fs-48 text-muted mb-3" />
                      <p className="text-muted">No {roleDisplayName.toLowerCase()} found</p>
                    </CardBody>
                  ) : (
                    <>
                      <div className="table-responsive">
                        <Table className="align-middle mb-0 table-hover table-centered">
                          <thead className="bg-light-subtle">
                            <tr>
                              <th>Name</th>
                              <th>Email</th>
                              <th>Role</th>
                              <th>Status</th>
                              <th>Created At</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {displayedUsers.map((u) => {
                              const fallbackImg = getRandomAvatar(u.id || u.name)
                              return (
                                <tr key={u.id}>
                                  <td>
                                    <Image
                                      src={u.avatarUrl ? formatUrl(u.avatarUrl) : fallbackImg}
                                      alt={u.name}
                                      width={32}
                                      height={32}
                                      className="avatar-sm rounded-circle me-2"
                                      style={{ objectFit: 'cover' }}
                                    />
                                    {u.name}
                                  </td>
                                  <td>{u.emailAddress}</td>
                                  <td>{u.role}</td>
                                  <td>
                                    <span className={`badge py-1 px-2`} style={u.status === 'ACTIVE' ? { backgroundColor: '#d1e7dd', color: '#0f5132' } : u.status === 'PENDING' ? { backgroundColor: '#003380', color: '#fff' } : { backgroundColor: '#6c757d', color: '#fff' }}>
                                      {u.status}
                                    </span>
                                  </td>
                                  <td>{u.createdAt ? new Date(u.createdAt).toLocaleString() : '-'}</td>
                                  <td>
                                    <div className="d-flex gap-2">
                                      <button
                                        className="btn btn-light btn-sm"
                                        onClick={() => router.push(`/user/details?id=${u.id}`)}
                                      >
                                        View
                                      </button>
                                      <button
                                        className="btn btn-soft-primary btn-sm"
                                        onClick={() => {
                                          setEditUser(u)
                                          setShowEdit(true)
                                        }}
                                        title={u.status === 'INACTIVE' ? 'Activate User' : 'Suspend User'}
                                      >
                                        {u.status === 'INACTIVE' ? 'Activate' : 'Suspend'}
                                      </button>
                                      <button
                                        className="btn btn-soft-danger btn-sm"
                                        onClick={() => {
                                          setConfirmDeleteId(u.id)
                                          setShowConfirm(true)
                                        }}
                                      >
                                        {operatingId === u.id && <Spinner size="sm" className="me-1" />}<IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </Table>
                      </div>

                      <CardFooter className="border-top">
                        <Pagination currentPage={currentPage + 1} totalPages={totalPages} onPageChange={(p) => {
                          setCurrentPage(p - 1)
                          getUsers()
                        }} />
                      </CardFooter>
                    </>
                  )}
                </>
              )}
            </Card>
          )}
        </Col>
      </Row>

      <EditUserModal
        show={showEdit}
        onHide={() => setShowEdit(false)}
        loading={loading}
        initialValues={{ status: editUser?.status || 'ACTIVE', statusReason: '', statusRemark: '' }}
        onSubmit={async (vals: any) => {
          if (!editUser) return
          setOperatingId(editUser.id)
          await updateUserStatus(editUser.id, {
            status: vals.status,
            statusReason: vals.statusReason,
            statusRemark: vals.statusRemark,
          })
          setOperatingId(null)
          setShowEdit(false)
        }}
      />

      <ConfirmModal
        show={showConfirm}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        confirmText="Delete"
        loading={operatingId === confirmDeleteId && loading}
        onCancel={() => {
          setShowConfirm(false)
          setConfirmDeleteId(null)
        }}
        onConfirm={async () => {
          if (confirmDeleteId == null) return
          setOperatingId(confirmDeleteId)
          await deleteUser(confirmDeleteId)
          setOperatingId(null)
          setShowConfirm(false)
          setConfirmDeleteId(null)
        }}
      />
    </>
  )
}

export default RoleBasedUsersList

