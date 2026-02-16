import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardBody, CardHeader, CardTitle, Col, Dropdown, DropdownMenu, DropdownToggle, Row } from 'react-bootstrap'
import { UserModel } from '@/types/user.model'
import { formatUrl } from '@/types/utils'

interface ProfileMainProps {
  user: UserModel
}

const ProfileMain = ({ user }: ProfileMainProps) => {
  return (
    <Row>
      <Col xl={9} lg={8}>
        <Card className="overflow-hidden">
          <CardBody>
            <div
              className="bg-primary profile-bg rounded-top position-relative mx-n3 mt-n3"
              style={{
                backgroundImage: user.coverUrl ? `url(${formatUrl(user.coverUrl)})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '150px'
              }}
            >
              <Image
                src={user.avatarUrl ? formatUrl(user.avatarUrl) : '/favicon.png'}
                alt="avatar"
                width={128}
                height={128}
                className="avatar-xl border border-light border-3 rounded-circle position-absolute top-100 start-0 translate-middle ms-5"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className="mt-5 d-flex flex-wrap align-items-center justify-content-between">
              <div>
                <h4 className="mb-1">
                  {user.name} {user.isVerified && <IconifyIcon icon="bxs:badge-check" className="text-success align-middle" />}
                </h4>
                <p className="mb-0 text-capitalize">{user.role.toLowerCase().replace(/_/g, ' ')}</p>
              </div>
              <div className="d-flex align-items-center gap-2 my-2 my-lg-0">
                <Link href="" className="btn btn-info">
                  <IconifyIcon icon="bx:message-dots" /> Message
                </Link>
                <Link href="" className="btn btn-outline-primary">
                  <IconifyIcon icon="bx:plus" /> Follow
                </Link>
                <Dropdown>
                  <DropdownToggle as={'a'} href="#" className="dropdown-toggle arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                    <IconifyIcon icon="solar:menu-dots-bold" className="fs-20 align-middle text-muted" />
                  </DropdownToggle>
                  <DropdownMenu className="dropdown-menu-end">
                    <a href="" className="dropdown-item">Download</a>
                    <a href="" className="dropdown-item">Export</a>
                    <a href="" className="dropdown-item">Import</a>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
            <Row className="mt-3 gy-2">
              <Col lg={2} xs={6}>
                <div className="d-flex align-items-center gap-2 border-end">
                  <div>
                    <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-28 text-primary" />
                  </div>
                  <div>
                    <h5 className="mb-1">3+ Years Job</h5>
                    <p className="mb-0">Experience</p>
                  </div>
                </div>
              </Col>
              <Col lg={2} xs={6}>
                <div className="d-flex align-items-center gap-2 border-end">
                  <div>
                    <IconifyIcon icon="solar:cup-star-bold-duotone" className="fs-28 text-primary" />
                  </div>
                  <div>
                    <h5 className="mb-1">5 Certificate</h5>
                    <p className="mb-0">Achieved</p>
                  </div>
                </div>
              </Col>
              <Col lg={2} xs={6}>
                <div className="d-flex align-items-center gap-2">
                  <div>
                    <IconifyIcon icon="solar:notebook-bold-duotone" className="fs-28 text-primary" />
                  </div>
                  <div>
                    <h5 className="mb-1">2 Internship</h5>
                    <p className="mb-0">Completed</p>
                  </div>
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Col>
      <Col xl={3} lg={4}>
        <Card>
          <CardHeader>
            <CardTitle as={'h4'}>Personal Information</CardTitle>
          </CardHeader>
          <CardBody>
            <div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:backpack-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14 text-capitalize">{user.role.toLowerCase().replace(/_/g, ' ')}</p>
              </div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14">
                  Lives in <span className="text-dark fw-semibold">{user.city || user.state || 'N/A'}, {user.country || ''}</span>
                </p>
              </div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14">
                  Followed by <span className="text-dark fw-semibold">{(user as any).followersCount || 0} People</span>
                </p>
              </div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:letter-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14 text-truncate">
                  Email{' '}
                  <Link href={`mailto:${user.emailAddress}`} className="text-primary fw-semibold">
                    {user.emailAddress}
                  </Link>
                </p>
              </div>
              {user.phoneNumber && (
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:phone-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">
                    Phone <span className="text-dark fw-semibold">{user.phoneNumber}</span>
                  </p>
                </div>
              )}
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:check-circle-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14 text-capitalize">
                  Status <span className={`badge bg-${user.status === 'ACTIVE' ? 'success' : 'warning'}-subtle text-${user.status === 'ACTIVE' ? 'success' : 'warning'} ms-1`}>{user.status.toLowerCase()}</span>
                </p>
              </div>
              <div className="mt-2">
                <Link href="/profile/settings" className="text-primary">
                  Settings
                </Link>
              </div>
            </div>
          </CardBody>
        </Card>
      </Col>
    </Row>
  )
}

export default ProfileMain
