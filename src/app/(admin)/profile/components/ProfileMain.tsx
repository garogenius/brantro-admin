import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardBody, CardHeader, CardTitle, Col, Dropdown, DropdownMenu, DropdownToggle, Row } from 'react-bootstrap'
import { UserModel } from '@/types/user.model'
import { formatUrl } from '@/types/utils'
import KYCStatusCard from './KYCStatusCard'

import { getRandomAvatar, getRandomCover } from '@/utils/avatar'

interface ProfileMainProps {
  user: UserModel
  analytics?: any
}

const ProfileMain = ({ user, analytics }: ProfileMainProps) => {
  const fallbackAvatar = getRandomAvatar(user.id || user.name)
  const fallbackCover = getRandomCover(user.id || user.name)

  const additional = (user as any).additionalInfo || (user as any).artistInfo || (user as any).influencerInfo || (user as any).creativeInfo || {};
  const genres = additional.genres || additional.contentFormats || additional.skills || [];

  const avatarSrc = user.avatarUrl ? formatUrl(user.avatarUrl) : fallbackAvatar;
  const coverSrc = user.coverUrl ? formatUrl(user.coverUrl) : (fallbackCover as any)?.src;

    const displayName =
    additional?.businessName ||
    additional?.displayName ||
    additional?.stageName ||
    user.name;

  return (
    <Row>
      <Col xl={8} lg={7}>
        <Card className="overflow-hidden">
          <CardBody>
            <div
              className="bg-primary profile-bg rounded-top position-relative mx-n3 mt-n3"
              style={{
                backgroundImage: `url("${coverSrc}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '150px',
                height: 'clamp(150px, 20vw, 250px)'
              }}

            >
              <Image
                src={avatarSrc}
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
                  {displayName} {user.isVerified && <IconifyIcon icon="bxs:badge-check" className="text-success align-middle" />}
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
              <Col lg={3} xs={6}>
                <div className="d-flex align-items-center gap-2 border-end">
                  <div>
                    <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-28 text-primary" />
                  </div>
                  <div>
                    <h5 className="mb-1">{additional.yearsOfExperience || additional.experienceLevel || 0}+ Years</h5>
                    <p className="mb-0">Experience</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} xs={6}>
                <div className="d-flex align-items-center gap-2 border-end">
                  <div>
                    <IconifyIcon icon="solar:cup-star-bold-duotone" className="fs-28 text-primary" />
                  </div>
                  <div>
                    <h5 className="mb-1">{additional.numberOfProductions || (user as any).projectsCount || 0} Items</h5>
                    <p className="mb-0">Productions</p>
                  </div>
                </div>
              </Col>
              {genres.length > 0 && (
                <Col lg={6} xs={12}>
                  <div className="d-flex align-items-center gap-2">
                    <div>
                      <IconifyIcon icon="solar:music-note-bold-duotone" className="fs-28 text-primary" />
                    </div>
                    <div>
                      <h5 className="mb-1 text-truncate" style={{ maxWidth: '250px' }}>{genres.join(', ')}</h5>
                      <p className="mb-0">Genres / Niche</p>
                    </div>
                  </div>
                </Col>
              )}
            </Row>

          </CardBody>
        </Card>
      </Col>
      <Col xl={4} lg={5}>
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
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:star-bold-duotone" className="fs-20 text-warning" />
                </div>
                <p className="mb-0 fs-14">
                  Rating <span className="text-dark fw-semibold">{analytics?.averageRating?.toFixed(1) || user.averageRating?.toFixed(1) || '0.0'}</span>
                  <span className="text-muted ms-1">({analytics?.totalReviews || 0} reviews)</span>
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

        <div className="mt-3">
          <KYCStatusCard />
        </div>
      </Col>
    </Row>
  )
}

export default ProfileMain
