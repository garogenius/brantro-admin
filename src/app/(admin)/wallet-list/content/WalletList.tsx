"use client";

import { useState, useEffect } from 'react'
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Table, Badge, Button, ButtonGroup } from 'react-bootstrap'
import useUsers from '@/hooks/useUsers'
import { formatCurrency } from '@/types/utils'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import SearchInput from '@/components/SearchInput'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import UserWalletCard from './components/UserWalletCard'
import AdjustWalletModal from './components/AdjustWalletModal'
import { useRouter } from 'next/navigation'
import UsersTableShimmer from '@/app/(admin)/users/content/components/UsersTableShimmer'
import UsersGridShimmer from '@/app/(admin)/users/content/components/UsersGridShimmer'

const WalletList = () => {
    const {
        users,
        fetching,
        getUsers,
        currentPage,
        totalPages,
        setCurrentPage,
        search,
        setSearch
    } = useUsers()

    const router = useRouter()
    const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid')
    const [showAdjustModal, setShowAdjustModal] = useState(false)
    const [selectedEmail, setSelectedEmail] = useState<string>('')

    useEffect(() => {
        getUsers()
    }, [currentPage, search, getUsers])

    const handleAdjust = (email: string) => {
        setSelectedEmail(email)
        setShowAdjustModal(true)
    }

    return (
        <Row>
            <AdjustWalletModal
                show={showAdjustModal}
                onHide={() => setShowAdjustModal(false)}
                onSuccess={() => getUsers()}
                initialEmail={selectedEmail}
            />

            <Col lg={12}>
                <Card className="border-0 shadow-sm mb-0">
                    <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                        <CardTitle as="h4" className="mb-0">
                            User Wallets
                        </CardTitle>

                        <div className="d-flex flex-wrap gap-2 align-items-center">
                            <SearchInput
                                placeholder="Search users or emails..."
                                value={search}
                                onChange={(val) => {
                                    setSearch(val)
                                    setCurrentPage(0)
                                }}
                                onSearch={() => getUsers()}
                            />

                            <ButtonGroup>
                                <Button
                                    variant={viewMode === 'list' ? 'primary' : 'light'}
                                    size="sm"
                                    onClick={() => setViewMode('list')}
                                    style={viewMode === 'list' ? { backgroundColor: '#003380', borderColor: '#003380' } : {}}
                                >
                                    <IconifyIcon icon="solar:list-bold-duotone" className="me-1" />
                                    List
                                </Button>
                                <Button
                                    variant={viewMode === 'grid' ? 'primary' : 'light'}
                                    size="sm"
                                    onClick={() => setViewMode('grid')}
                                    style={viewMode === 'grid' ? { backgroundColor: '#003380', borderColor: '#003380' } : {}}
                                >
                                    <IconifyIcon icon="solar:widget-bold-duotone" className="me-1" />
                                    Grid
                                </Button>
                            </ButtonGroup>
                        </div>
                    </CardHeader>
                </Card>

                <div className="mt-3">
                    {fetching ? (
                        viewMode === 'list' ? <UsersTableShimmer /> : <UsersGridShimmer />
                    ) : users.length === 0 ? (
                        <EmptyState title="Wallets" message="No users with wallets found" />
                    ) : (
                        <>
                            {viewMode === 'list' ? (
                                <Card className="border-0 shadow-sm">
                                    <div className="table-responsive">
                                        <Table className="align-middle mb-0 table-hover">
                                            <thead className="bg-light-subtle">
                                                <tr>
                                                    <th>User</th>
                                                    <th>Email</th>
                                                    <th>Phone</th>
                                                    <th>Role</th>
                                                    <th>Wallet Balance</th>
                                                    <th className="text-end">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {users.map((u) => (
                                                    <tr key={u.id}>
                                                        <td>
                                                            <div className="fw-semibold text-dark">{u.name}</div>
                                                            <small className="text-muted">ID: #{u.id}</small>
                                                        </td>
                                                        <td>{u.emailAddress}</td>
                                                        <td>{u.phoneNumber || <span className="text-muted">N/A</span>}</td>
                                                        <td>
                                                            <Badge bg="primary-subtle" className="text-primary">{u.role}</Badge>
                                                        </td>
                                                        <td className="fw-bold text-dark">
                                                            {formatCurrency((u as any).wallet?.balance ?? 0)}
                                                        </td>
                                                        <td className="text-end">
                                                            <div className="d-flex justify-content-end gap-2">
                                                                <Button
                                                                    variant="light"
                                                                    size="sm"
                                                                    onClick={() => router.push(`/user/details?id=${u.id}`)}
                                                                >
                                                                    View
                                                                </Button>
                                                                <Button
                                                                    variant="primary"
                                                                    size="sm"
                                                                    onClick={() => handleAdjust(u.emailAddress)}
                                                                    style={{ backgroundColor: '#003380', borderColor: '#003380' }}
                                                                >
                                                                    Update
                                                                </Button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </div>
                                </Card>
                            ) : (
                                <Row className="g-3">
                                    {users.map((u) => (
                                        <Col key={u.id} sm={6} md={4} xl={3}>
                                            <UserWalletCard
                                                user={u}
                                                onAdjust={handleAdjust}
                                                onView={() => router.push(`/user/details?id=${u.id}`)}
                                            />
                                        </Col>
                                    ))}
                                </Row>
                            )}

                            <div className="mt-4">
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={setCurrentPage}
                                />
                            </div>
                        </>
                    )}
                </div>
            </Col>
        </Row>
    )
}

export default WalletList
