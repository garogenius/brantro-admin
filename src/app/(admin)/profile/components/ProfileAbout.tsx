import qrCodeImg from '@/assets/images/qr-code.png'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardBody, CardHeader, CardTitle, Col, Row } from 'react-bootstrap'
import { UserModel } from '@/types/user.model'

import UserSocialAccounts from '@/app/(admin)/users/content/components/UserSocialAccounts'
import Review from '@/app/(admin)/templates/content/components/Review'

interface ProfileAboutProps {
  user: UserModel
  isMine?: boolean
  userId?: number
  analytics?: any
}

const RoleInfo = ({ user }: { user: UserModel }) => {
  if (user.role === 'INFLUENCER' && user.influencerInfo) {
    return (
      <div className="mt-4">
        <CardTitle as={'h4'} className="mb-2">Social Niche & Platform</CardTitle>
        <p className="text-muted mb-0">{user.influencerInfo.niche} • {user.influencerInfo.primaryPlatform}</p>
        <p className="text-muted small">{user.influencerInfo.contentCategory}</p>
      </div>
    );
  }
  if (user.role === 'CREATIVE' && user.creativeInfo) {
    return (
      <div className="mt-4">
        <CardTitle as={'h4'} className="mb-2">Creative Focus</CardTitle>
        <p className="text-muted mb-0">{user.creativeInfo.creativeType} • {user.creativeInfo.specialization}</p>
        <p className="text-muted small">Tools: {user.creativeInfo.toolsUsed?.join(', ')}</p>
      </div>
    );
  }
  if (user.role === 'HOST' && user.hostInfo) {
    return (
      <div className="mt-4">
        <CardTitle as={'h4'} className="mb-2">Business Information</CardTitle>
        <p className="text-muted mb-0">{user.hostInfo.businessName}</p>
        <p className="text-muted small">Operating in: {user.hostInfo.operatingCities?.join(', ')}</p>
      </div>
    );
  }
  const additional = (user as any).additionalInfo || (user as any).artistInfo || (user as any).influencerInfo || (user as any).creativeInfo || {};
  if (user.role === 'ARTIST' || additional.stageName) {
    return (
      <div className="mt-4">
        <CardTitle as={'h4'} className="mb-2">Artist Information</CardTitle>
        <p className="text-muted mb-0"><strong>Stage Name:</strong> {additional.stageName || 'N/A'}</p>
        <p className="text-muted mb-0"><strong>Profession:</strong> {additional.primaryProfession || 'Artist'}</p>
        <p className="text-muted mb-0"><strong>Specialization:</strong> {additional.specialization || 'N/A'}</p>
        <p className="text-muted small">Management: {additional.managementType || 'Self'}</p>
      </div>
    );
  }
  return null;
};

const ProfileAbout = ({ user, isMine, userId, analytics }: ProfileAboutProps) => {
  const getSkills = () => {
    const additional = (user as any).additionalInfo || (user as any).artistInfo || (user as any).influencerInfo || (user as any).creativeInfo || {};
    if (additional.genres) return additional.genres;
    if (user.influencerInfo?.contentFormats) return user.influencerInfo.contentFormats;
    if (user.creativeInfo?.skills) return user.creativeInfo.skills;
    if (user.artistInfo?.genres) return user.artistInfo.genres;
    return [];
  };

  const additional = (user as any).additionalInfo || (user as any).artistInfo || (user as any).influencerInfo || (user as any).creativeInfo || {};
  const skills = getSkills();

  const displayName = additional?.businessName || additional?.displayName || additional?.stageName || user.name;
  const profileUrl = `https://brantro.com/u/${displayName?.toLowerCase().replace(/\s+/g, '-') || user.id}`;


  return (
    <Row>
      <Col xl={8} lg={7}>
        <Card>
          <CardHeader>
            <CardTitle as={'h4'}>About</CardTitle>
          </CardHeader>
          <CardBody>
            <p className="text-muted">
              {user.bio || "No bio available. Add a bio to tell people more about yourself."}
            </p>

            <RoleInfo user={user} />

            <Row className="g-2 mt-4 mb-4">
              <Col lg={6}>
                <div className="border p-3 rounded">
                  <CardTitle as={'h4'}>Expertise</CardTitle>
                  <div className="d-flex gap-2 flex-wrap mt-3">
                    {skills.slice(0, 4).length > 0 ? skills.slice(0, 4).map((skill: string, idx: number) => (
                      <span key={idx} className="badge bg-body text-muted px-2 py-1 fs-12">#{skill}</span>
                    )) : (
                      <span className="text-muted small">No expertise listed yet</span>
                    )}
                  </div>

                </div>
              </Col>

              <Col lg={6}>
                <div className="border p-3 rounded">
                  <CardTitle as={'h4'}>Interests</CardTitle>
                  <div className="d-flex gap-2 flex-wrap mt-3">
                    {skills.slice(4, 8).length > 0 ? skills.slice(4, 8).map((skill: string, idx: number) => (
                      <span key={idx} className="badge bg-body text-muted px-2 py-1 fs-12">#{skill}</span>
                    )) : (
                      <span className="text-muted small">No interests listed yet</span>
                    )}
                  </div>


                  <p className="mb-0 text-dark mt-3">
                    Active Status :<span className="badge bg-success-subtle text-success ms-1">Yes</span>
                  </p>
                </div>
              </Col>
            </Row>
            <CardTitle as={'h4'}>Core Skills :</CardTitle>
            <div className="d-flex flex-wrap gap-2 mt-2">
              {skills.map((skill: string, idx: number) => (
                <span key={idx} className="badge bg-primary-subtle text-primary px-3 py-2 fs-14 text-capitalize">
                  {skill}
                </span>
              ))}
            </div>

          </CardBody>
        </Card>

        {/* User Detailed Information */}
        <Card className="mt-4">
          <CardHeader>
            <CardTitle as={'h4'}>Detailed Information</CardTitle>
          </CardHeader>
          <CardBody>
            <Row className="gy-3">
              {[
                { label: 'Primary Profession', value: additional.primaryProfession || (user.role === 'ARTIST' ? 'Actor' : null) },
                { label: 'Specialization', value: additional.specialization },
                { label: 'Experience', value: additional.yearsOfExperience ? `${additional.yearsOfExperience} Years` : additional.experienceLevel },
                { label: 'Productions', value: additional.numberOfProductions },
                { label: 'Management', value: additional.managementType },
                { label: 'Availability', value: additional.availabilityType },
              ].filter(item => item.value).map((item, idx) => (
                <Col md={6} key={idx}>
                  <p className="text-muted small mb-1">{item.label}</p>
                  <p className="text-dark fw-medium mb-0">{item.value}</p>
                </Col>
              ))}
              {additional.portfolioLink && (
                <Col md={12}>
                  <p className="text-muted small mb-1">Portfolio</p>
                  <Link href={additional.portfolioLink} target="_blank" className="text-primary text-truncate d-block">
                    {additional.portfolioLink}
                  </Link>
                </Col>
              )}
            </Row>
          </CardBody>
        </Card>


        {/* Reviews Section */}
        <div className="mt-4">
          <Review fullWidth targetType={(user.role === 'HOST' ? 'HOST' : (user.role === 'DESIGNER' || user.role === 'CREATIVE' ? 'DESIGNER' : 'USER'))} targetId={user.id} />
        </div>
      </Col>
      <Col xl={4} lg={5}>
        <UserSocialAccounts isMine={isMine} userId={userId} hideTotalFollowers={true} />

        {/* Reviews Summary Card */}
        {analytics && (
          <Card className="mt-3">
            <CardBody>
              <h4 className="mb-0 text-dark fw-medium text-center">Reviews Summary</h4>
              <div className="p-2 d-flex gap-3 bg-light align-items-center justify-content-center mt-3 rounded">
                <ul className="d-flex text-warning m-0 fs-24 list-unstyled">
                  {Array.from({ length: 5 }).map((_, index) => {
                    const avg = Number(analytics?.averageRating || 0);
                    const full = index + 1 <= Math.floor(avg);
                    const half = !full && index < avg;
                    return (
                      <li key={index}>
                        <IconifyIcon icon={full ? 'bxs:star' : half ? 'bxs:star-half' : 'bx:star'} />
                      </li>
                    );
                  })}
                </ul>
                <p className="mb-0 text-dark fw-medium fs-16">{Number(analytics?.averageRating || 0).toFixed(1)} Out of 5</p>
              </div>
              <p className="text-primary mt-2 fw-medium text-center">Based on {Number(analytics?.totalReviews || 0).toLocaleString()} Reviews</p>
              <div className="my-3">
                {[
                  { star: 5, count: Number(analytics?.fiveStar || 0) },
                  { star: 4, count: Number(analytics?.fourStar || 0) },
                  { star: 3, count: Number(analytics?.threeStar || 0) },
                  { star: 2, count: Number(analytics?.twoStar || 0) },
                  { star: 1, count: Number(analytics?.oneStar || 0) },
                ].map((item) => {
                  const total = Number(analytics?.totalReviews || 0);
                  const pct = total > 0 ? Math.min(100, Math.round((item.count / total) * 100)) : 0;
                  return (
                    <div className="d-flex align-items-center gap-3 my-2" key={item.star}>
                      <h6 className="mb-0 flex-shrink-0">{item.star}&nbsp;star :</h6>
                      <div className="w-100">
                        <div className="progress rounded" style={{ height: '8px' }}>
                          <div className="progress-bar bg-warning" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <span className="text-muted small flex-shrink-0" style={{ minWidth: 40, textAlign: 'right' }}>{item.count}</span>
                    </div>
                  );
                })}
              </div>
            </CardBody>
          </Card>
        )}


        <Card className="overflow-hidden z-1 mt-3">

          <CardBody className="text-center">
            <CardTitle as={'h4'} className="mb-2">
              Share your profile
            </CardTitle>
            <p className="text-muted">Now that your profile is ready, go ahead and share it to start generating leads.</p>
            <Image src={qrCodeImg} alt="qrCodeImg" className="avatar-xl" />
            <ul className="list-inline d-flex gap-1 my-3  align-items-center justify-content-center">
              <li className="list-inline-item">
                <Link href="" className="btn btn-soft-primary avatar-sm d-flex align-items-center justify-content-center fs-20">
                  <IconifyIcon height={20} width={20} icon="bxl:facebook" />
                </Link>
              </li>
              <li className="list-inline-item">
                <Link href="" className="btn btn-soft-danger avatar-sm d-flex align-items-center justify-content-center fs-20">
                  <IconifyIcon width={20} height={20} icon="bxl:instagram" />
                </Link>
              </li>
              <li className="list-inline-item">
                <Link href="" className="btn btn-soft-info avatar-sm d-flex align-items-center justify-content-center  fs-20">
                  <IconifyIcon width={20} height={20} icon="bxl:twitter" />
                </Link>
              </li>
              <li className="list-inline-item">
                <Link href="" className="btn btn-soft-success avatar-sm d-flex align-items-center justify-content-center fs-20">
                  <IconifyIcon width={20} height={20} icon="bxl:whatsapp" />
                </Link>
              </li>
              <li className="list-inline-item">
                <Link href="" className="btn btn-soft-warning avatar-sm d-flex align-items-center justify-content-center fs-20">
                  <IconifyIcon width={20} height={20} icon="bx:envelope" />
                </Link>
              </li>
            </ul>
            <p className="text-muted">Copy the URL below and share it with your friends:</p>
            <p className="d-flex align-items-center border p-2 rounded-2 border-dashed bg-body text-start mb-0 text-truncate">
              {profileUrl}
              <Link href="" className="ms-auto fs-4" onClick={(e) => {
                e.preventDefault();
                navigator.clipboard.writeText(profileUrl);
              }}>
                <IconifyIcon icon="bx:copy" />
              </Link>
            </p>
          </CardBody>
        </Card>
      </Col>

    </Row >
  )
}

export default ProfileAbout
