"use client";

import React from 'react'
import { Badge, Card, CardBody, CardFooter, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row, Col, Button } from 'react-bootstrap'
import Image from 'next/image'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import type { UserModel } from '@/types/user.model'
import { currency } from '@/context/constants'

interface UserCardProps {
  user: UserModel
  onEdit: () => void
  onDelete: () => void
  onView?: () => void
}

const UserCard: React.FC<UserCardProps> = ({ user, onEdit, onDelete, onView }) => {
  const statusVariant = user.status === 'ACTIVE' ? 'success' : user.status === 'PENDING' ? 'warning' : 'secondary'
  const isBlocked = user.status === 'INACTIVE'

  // derive designer pricing details (if present on list payload)
  const additional: any = (user as any)?.additionalInfo || (user as any)?.designerInfo || null
  const pricingModel: string | null = additional?.pricingModel ?? null
  const priceNumber: number | null = additional?.price != null && !isNaN(Number(additional?.price)) ? Number(additional?.price) : null
  const displayName = user.role === 'MEDIA_HOUSE' ? (additional?.businessName || user.name) : user.name

  return (
    <Card className="h-100 shadow-sm border-0">
      <CardBody>
        <div className="position-relative bg-light p-2 rounded text-center">
          {user.avatarUrl ? (
            <Image src={user.avatarUrl} alt={user.name} width={96} height={96} className="rounded-circle avatar-xxl" />
          ) : (
            <span className="d-inline-flex align-items-center justify-content-center rounded-circle bg-light-subtle" style={{ width: 96, height: 96 }}>
              <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-32" />
            </span>
          )}
          <div className="position-absolute top-0 end-0 m-1">
            <Dropdown align="end">
              <DropdownToggle as={'a'} className="dropdown-toggle arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                <IconifyIcon icon="iconamoon:menu-kebab-vertical-circle-duotone" className="fs-20 align-middle text-muted" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                {onView && <DropdownItem onClick={onView}>View Profile</DropdownItem>}
                <DropdownItem onClick={onEdit}>{isBlocked ? 'Unblock User' : 'Block User'}</DropdownItem>
                <DropdownItem onClick={onDelete} className="text-danger">Delete</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-between my-3">
          <div>
            <h5 className="mb-1">
              {displayName}
              {user.role !== 'MEDIA_HOUSE' && (
                <span className="text-muted fs-13 ms-1">({user.role})</span>
              )}
            </h5>
            <div className="text-break small">
              {user.emailAddress}
            </div>
            <div className="d-flex align-items-center gap-2 mt-1">
              {Array.from({ length: 5 }).map((_, i) => {
                const rating = Number((user as any)?.averageRating ?? 0)
                const filled = i < Math.round(rating)
                return (
                  <IconifyIcon
                    key={i}
                    icon={filled ? 'solar:star-bold' : 'solar:star-linear'}
                    className={filled ? 'text-warning' : 'text-muted'}
                  />
                )
              })}
              <span className="small text-muted">{Number((user as any)?.averageRating ?? 0).toFixed(1)}</span>
              <span className="ms-2 d-inline-flex align-items-center gap-1 small">
                <IconifyIcon icon="solar:heart-bold" className="text-danger" />
                {(user as any)?.totalLikes ?? 0}
              </span>
            </div>
            {user.role === 'DESIGNER' && (pricingModel || priceNumber !== null) && (
              <div className="mt-1 d-flex align-items-center gap-2 flex-wrap">
                {pricingModel && (
                  <span className="badge bg-secondary-subtle text-secondary">{pricingModel}</span>
                )}
                {priceNumber !== null && (
                  <span className="fw-semibold">
                    {currency}
                    {priceNumber.toLocaleString()}
                  </span>
                )}
              </div>
            )}
          </div>
          <div>
            <p className="mb-0">
              <span className={`badge bg-${statusVariant} text-${statusVariant} bg-${statusVariant}-subtle fs-12 me-1`}>
                {user.status}
              </span>
              {user.isVerified && (
                <span className="badge bg-success-subtle text-success fs-12">Verified</span>
              )}
            </p>
          </div>
        </div>

        <div>
          {user.address && (
            <p className="d-flex align-items-center gap-2 mb-1 small text-muted">
              <IconifyIcon icon="solar:point-on-map-bold-duotone" className="fs-18" style={{ color: '#003380' }} />
              {user.address}
            </p>
          )}
          {user.phoneNumber && (
            <p className="d-flex align-items-center gap-2 mb-1 small text-muted">
              <IconifyIcon icon="solar:outgoing-call-rounded-bold-duotone" className="fs-18" style={{ color: '#003380' }} />
              {user.phoneNumber}
            </p>
          )}
          <p className="d-flex align-items-center gap-2 mb-0 small text-muted">
            <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-18" style={{ color: '#003380' }} />
            Joined {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}
          </p>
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
        <Button variant={isBlocked ? 'success' : 'light'} className="w-100" onClick={onEdit}>
          {isBlocked ? 'Activate' : 'Suspend'}
        </Button>
        <Button variant="soft-danger" size="sm" className="d-inline-flex align-items-center p-1" onClick={onDelete} aria-label="Delete User">
          <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
        </Button>
      </CardFooter>
    </Card>
  )
}

export default UserCard

