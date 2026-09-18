import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardBody, CardHeader, CardTitle, Col, Dropdown, DropdownMenu, DropdownToggle, Row } from 'react-bootstrap'
import { UserModel } from '@/types/user.model'
import { formatUrl } from '@/types/utils'
import KYCStatusCard from './KYCStatusCard'

import { getRandomAvatar, getRandomCover } from '@/utils/avatar'

import useProfile from '@/hooks/useProfile'
import { useRef } from 'react'

interface ProfileMainProps {
  user: UserModel
  analytics?: any
  isMine?: boolean
}

export const ProfileMainLeft = ({ user, analytics, isMine }: ProfileMainProps) => {
  const isAdmin = user.role?.toUpperCase() === 'ADMIN' || user.role?.toUpperCase() === 'SUPER_ADMIN';
  const { updateProfile, loading } = useProfile()
  const avatarInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)

  const fallbackAvatar = getRandomAvatar(user.id || user.name)
  const fallbackCover = getRandomCover(user.id || user.name)

  const additional = (user as any)?.additionalInfo || {};
  const genres = additional.genres || additional.contentFormats || additional.skills || [];

  const avatarSrc = user.avatarUrl ? formatUrl(user.avatarUrl) : fallbackAvatar;
  const coverSrc = user.coverUrl ? formatUrl(user.coverUrl) : (fallbackCover as any)?.src;

    const displayName =
    additional?.businessName ||
    additional?.displayName ||
    additional?.stageName ||
    user.name;

  const currentManager = (user as any).manager;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cover') => {
    const file = e.target.files?.[0]
    if (!file) return

    const values = type === 'avatar' ? { avatarFile: file } : { coverFile: file }
    await updateProfile(user.id, values)
  }

  return (
    <>
      <input
        type="file"
        ref={avatarInputRef}
        className="d-none"
        accept="image/*"
        onChange={(e) => handleFileChange(e, 'avatar')}
      />
      <input
        type="file"
        ref={coverInputRef}
        className="d-none"
        accept="image/*"
        onChange={(e) => handleFileChange(e, 'cover')}
      />
      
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
              {isMine && (
                <button
                  type="button"
                  className="btn btn-sm btn-light position-absolute bottom-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                  style={{ width: '32px', height: '32px', zIndex: 2 }}
                  onClick={() => coverInputRef.current?.click()}
                  disabled={loading}
                >
                  <IconifyIcon icon="solar:camera-bold" className="fs-18 text-primary" />
                </button>
              )}
              <div className="position-absolute top-100 start-0 translate-middle ms-5" style={{ zIndex: 3 }}>
                <div className="position-relative">
                  <Image
                    src={avatarSrc}
                    alt="avatar"
                    width={128}
                    height={128}
                    className="avatar-xl border border-light border-3 rounded-circle"
                    style={{ objectFit: 'cover' }}
                  />
                  {isMine && (
                    <button
                      type="button"
                      className="btn btn-sm btn-light position-absolute bottom-0 end-0 rounded-circle d-flex align-items-center justify-content-center shadow-sm border border-light"
                      style={{ width: '32px', height: '32px', transform: 'translate(10%, 10%)' }}
                      onClick={() => avatarInputRef.current?.click()}
                      disabled={loading}
                    >
                      <IconifyIcon icon="solar:camera-bold" className="fs-18 text-primary" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 d-flex flex-wrap align-items-center justify-content-between">
              <div>
                <h4 className="mb-1">
                  {displayName} {user.isVerified && <IconifyIcon icon="bxs:badge-check" className="text-success align-middle" />}
                </h4>
                <p className="mb-0 text-capitalize">{user.role.toLowerCase().replace(/_/g, ' ')}</p>
              </div>
              <div className="d-flex align-items-center gap-2 my-2 my-lg-0">
                {isMine ? (
                  <Link href="/profile/settings" className="btn btn-primary d-flex align-items-center gap-1">
                    <IconifyIcon icon="solar:user-bold-duotone" /> Update Profile
                  </Link>
                ) : (
                  <>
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
                  </>
                )}
              </div>
            </div>
            {!isAdmin && (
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
            )}

          </CardBody>
        </Card>
</>
)}

export const ProfileMainRight = ({ user, analytics, isMine }: ProfileMainProps) => {
  const isAdmin = user.role?.toUpperCase() === "ADMIN" || user.role?.toUpperCase() === "SUPER_ADMIN";
  const currentManager = (user as any).manager;
  
  const audienceStats = (user as any).analytics || {};
  const isInfluencerOrCreator = ['INFLUENCER', 'CREATOR', 'ARTIST', 'UGC_CREATOR'].includes(user.role?.toUpperCase());
  
  return (
<>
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

            </div>
          </CardBody>
        </Card>

        {isInfluencerOrCreator && (
          <div className="mt-3">
            <Card>
              <CardHeader>
                <CardTitle as={'h4'}>Audience Analytics</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-primary-subtle d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:users-group-two-rounded-bold-duotone" className="fs-20 text-primary" />
                  </div>
                  <div className="flex-grow-1">
                    <p className="mb-0 fs-14 text-muted">Followers</p>
                    <h5 className="mb-0 fw-bold">{audienceStats.followersCount || (user as any).followersCount || 0}</h5>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-info-subtle d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:eye-bold-duotone" className="fs-20 text-info" />
                  </div>
                  <div className="flex-grow-1">
                    <p className="mb-0 fs-14 text-muted">Profile Views</p>
                    <h5 className="mb-0 fw-bold">{audienceStats.profileViews || 0}</h5>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-success-subtle d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:chart-bold-duotone" className="fs-20 text-success" />
                  </div>
                  <div className="flex-grow-1">
                    <p className="mb-0 fs-14 text-muted">Impressions</p>
                    <h5 className="mb-0 fw-bold">{audienceStats.impressions || 0}</h5>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-warning-subtle d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:target-bold-duotone" className="fs-20 text-warning" />
                  </div>
                  <div className="flex-grow-1">
                    <p className="mb-0 fs-14 text-muted">Reach</p>
                    <h5 className="mb-0 fw-bold">{audienceStats.reach || 0}</h5>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {currentManager && (
          <div className="mt-3">
            <Card>
              <CardHeader>
                <CardTitle as={'h4'}>Talent Manager</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="avatar-md bg-light-subtle rounded-circle d-flex align-items-center justify-content-center overflow-hidden flex-shrink-0">
                    {currentManager.avatarUrl ? (
                       <img src={formatUrl(currentManager.avatarUrl)} alt={currentManager.name} className="img-fluid w-100 h-100 object-fit-cover" />
                    ) : (
                       <IconifyIcon icon="solar:user-bold-duotone" className="fs-24 text-primary" />
                    )}
                  </div>
                  <div className="overflow-hidden">
                    <h5 className="mb-1 text-truncate">{currentManager.name}</h5>
                    <p className="mb-0 text-muted fs-14 text-truncate">{currentManager.emailAddress}</p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 mb-3">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded flex-shrink-0">
                    <IconifyIcon icon="solar:phone-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">
                    Phone <span className="text-dark fw-semibold">{currentManager.phoneNumber || 'N/A'}</span>
                  </p>
                </div>
                
                {currentManager.additionalInfo?.serviceTypes && currentManager.additionalInfo.serviceTypes.length > 0 && (
                  <div className="d-flex align-items-start gap-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded flex-shrink-0 mt-1">
                      <IconifyIcon icon="solar:star-fall-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <div>
                      <p className="mb-1 fs-14 text-muted">Management Services</p>
                      <div className="d-flex flex-wrap gap-1">
                        {currentManager.additionalInfo.serviceTypes.map((s: string, idx: number) => (
                           <span key={idx} className="badge bg-light text-dark border">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        )}

        {!isAdmin && (
          <div className="mt-3">
            <KYCStatusCard />
          </div>
        )}
</>
)}
