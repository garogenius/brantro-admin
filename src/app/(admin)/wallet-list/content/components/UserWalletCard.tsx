"use client";

import React from 'react'
import { Badge, Card, CardBody, CardFooter, Row, Col, Button } from 'react-bootstrap'
import Image from 'next/image'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import type { UserModel } from '@/types/user.model'
import { formatCurrency, formatUrl } from '@/types/utils'
import { getRandomAvatar } from '@/utils/avatar'

interface UserWalletCardProps {
    user: UserModel
    onAdjust: (email: string) => void
    onView?: () => void
}

const UserWalletCard: React.FC<UserWalletCardProps> = ({ user, onAdjust, onView }) => {
    const fallbackAvatar = getRandomAvatar(user.id || user.name)

    // Try to find balance in potential nested wallet object
    const balance = (user as any).wallet?.balance ?? 0;

    return (
        <Card className="h-100 shadow-sm border-0 transaction-card">
            <CardBody>
                <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="avatar-md border border-light border-3 rounded-circle overflow-hidden shadow-sm flex-shrink-0" style={{ width: 56, height: 56 }}>
                        {user.avatarUrl ? (
                            <Image src={formatUrl(user.avatarUrl)} alt={user.name} width={56} height={56} className="w-100 h-100 object-fit-cover" />
                        ) : (
                            <Image src={fallbackAvatar} alt={user.name} width={56} height={56} className="w-100 h-100 object-fit-cover" />
                        )}
                    </div>
                    <div className="flex-grow-1 overflow-hidden">
                        <h5 className="mb-0 text-truncate fw-bold">{user.name}</h5>
                        <div className="d-flex align-items-center gap-1 text-muted small mt-1">
                            <IconifyIcon icon="solar:letter-bold-duotone" className="fs-14" />
                            <span className="text-truncate">{user.emailAddress}</span>
                        </div>
                        {user.phoneNumber && (
                            <div className="d-flex align-items-center gap-1 text-muted small">
                                <IconifyIcon icon="solar:phone-bold-duotone" className="fs-14" />
                                <span>{user.phoneNumber}</span>
                            </div>
                        )}
                    </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <Badge bg="primary-subtle" className="text-primary">{user.role}</Badge>
                    {user.status && (
                        <Badge bg={user.status === 'ACTIVE' ? 'success-subtle' : 'warning-subtle'} className={`text-${user.status === 'ACTIVE' ? 'success' : 'warning'}`}>
                            {user.status}
                        </Badge>
                    )}
                </div>

                <div className="bg-light-subtle p-4 rounded mb-0 text-center border border-dashed">
                    <p className="text-muted small mb-2 text-uppercase fw-semibold tracking-wider">Current Wallet Balance</p>
                    <h2 className="mb-2 fw-bold text-dark display-6">{formatCurrency(balance)}</h2>
                    <div className="d-flex align-items-center justify-content-center gap-1 text-muted small">
                        <IconifyIcon icon="solar:wallet-bold-duotone" className="fs-14" />
                        <span>Wallet ID: <span className="fw-medium text-dark">#{user.walletId || (user as any).wallet?.id || 'N/A'}</span></span>
                    </div>
                </div>
            </CardBody>
            <CardFooter className="border-top gap-1 hstack">
                <Button
                    className="w-100"
                    onClick={onView}
                    style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                >
                    View Profile
                </Button>
                <Button
                    variant="light"
                    className="w-100 d-flex align-items-center justify-content-center gap-1 fw-medium"
                    onClick={() => onAdjust(user.emailAddress)}
                >
                    <IconifyIcon icon="solar:wallet-money-bold-duotone" className="fs-18" />
                    Wallet Update
                </Button>
            </CardFooter>
        </Card>
    )
}

export default UserWalletCard
