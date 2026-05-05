"use client";

import { useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner, ButtonGroup, Button } from 'react-bootstrap'
import PageTItle from '@/components/PageTItle'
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
import EditUserModal from './components/EditUserModal'
import StatCard from '@/components/StatCard'
import UserCard from '@/app/(admin)/users/content/components/UserCard'
import ConfirmModal from '@/components/modals/ConfirmModal'
import { getRandomAvatar } from '@/utils/avatar'
import { formatUrl } from '@/types/utils'

const UsersList = () => {
  const { users, analytics, fetching, loading, getUsers, updateUser, updateUserStatus, deleteUser, currentPage, totalPages, setCurrentPage, search, setSearch, filter, setFilter } = useUsers()
  const router = useRouter()

  const [operatingId, setOperatingId] = useState<number | null>(null)
  const [showEdit, setShowEdit] = useState(false)
  const [editUser, setEditUser] = useState<any | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid')
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    getUsers()
  }, [currentPage, search, getUsers])

  return (
    <>
      <PageTItle title="USERS " />

      {/* Analytics cards (duplicate of customer cards style) */}
      <Row>
        <Col md={6} xl={3}>
          <StatCard title="Users" value={analytics?.users ?? 0} icon="solar:users-group-two-rounded-bold-duotone" />
        </Col>
        <Col md={6} xl={3}>
          <StatCard title="Hosts" value={analytics?.hosts ?? 0} icon="solar:screen-share-bold-duotone" />
        </Col>
        <Col md={6} xl={3}>
          <StatCard title="Designers" value={analytics?.designers ?? 0} icon="solar:pen-2-bold-duotone" />
        </Col>
        <Col md={6} xl={3}>
          <StatCard title="Admins" value={analytics?.admins ?? 0} icon="solar:shield-user-bold-duotone" />
        </Col>
      </Row>

      {/* Users - Grid/List */}
      <Row className="mt-3">
        <Col xl={12}>
          {viewMode === 'grid' ? (
            <>
              <Card className="border-0 shadow-sm mb-2">
                <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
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
                        setFilter({ status: v.toString() })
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
                  </div>
                </CardHeader>
              </Card>
              <FilterSummary filter={filter} />

              {fetching ? (
                <UsersGridShimmer />
              ) : (
                <div className="mt-3">
                  <Row className="g-2">
                    {users.map((u) => (
                      <Col key={u.id} xs={12} sm={6} md={4} xl={3}>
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
                </div>
              )}

              <div className="mt-3">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
              </div>
            </>
          ) : (
            <Card>
              <div className="d-flex card-header flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-2">
                <CardTitle as={'h4'}>All Users List</CardTitle>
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
                    title="Filters"
                    options={[
                      { label: 'All', value: '' },
                      { label: 'Active', value: 'ACTIVE' },
                      { label: 'Pending', value: 'PENDING' },
                      { label: 'InActive', value: 'INACTIVE' },
                    ]}
                    onSelect={(v) => {
                      setFilter({ status: v.toString() })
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
                </div>
              </div>

              <FilterSummary filter={filter} />

              {fetching ? (
                <UsersTableShimmer />
              ) : (
                <>
                  <div className="table-responsive">
                    <table className="table align-middle mb-0 table-hover table-centered">
                      <thead className="bg-light-subtle">
                        <tr>
                          <th style={{ width: 20 }}>
                            <div className="form-check">
                              <input type="checkbox" className="form-check-input" id="select-all" />
                              <label className="form-check-label" htmlFor="select-all" />
                            </div>
                          </th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Status</th>
                          <th>Created At</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u.id}>
                            <td>
                              <div className="form-check">
                                <input type="checkbox" className="form-check-input" id={`select-${u.id}`} />
                                <label className="form-check-label" htmlFor={`select-${u.id}`}>&nbsp;</label>
                              </div>
                            </td>
                            <td>
                              {(() => {
                                const fallbackImg = getRandomAvatar(u.id || u.name)
                                return (
                                  <>
                                    <Image
                                      src={u.avatarUrl ? formatUrl(u.avatarUrl) : fallbackImg}
                                      alt={u.name}
                                      width={32}
                                      height={32}
                                      className="avatar-sm rounded-circle me-2"
                                      style={{ objectFit: 'cover' }}
                                    />
                                    {u.name}
                                  </>
                                )
                              })()}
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
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <CardFooter className="border-top">
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                  </CardFooter>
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

export default UsersList

