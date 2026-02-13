import qrCodeImg from '@/assets/images/qr-code.png'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardBody, CardHeader, CardTitle, Col, Row } from 'react-bootstrap'
import { UserModel } from '@/types/user.model'

interface ProfileAboutProps {
  user: UserModel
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
  return null;
};

const ProfileAbout = ({ user }: ProfileAboutProps) => {
  const getSkills = () => {
    if (user.influencerInfo?.contentFormats) return user.influencerInfo.contentFormats;
    if (user.creativeInfo?.skills) return user.creativeInfo.skills;
    if (user.artistInfo?.genres) return user.artistInfo.genres;
    return ['General', 'Marketing', 'Consulting'];
  };

  const skills = getSkills();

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
                    {skills.slice(0, 4).map((skill: string, idx: number) => (
                      <span key={idx} className="badge bg-body text-muted px-2 py-1 fs-12">#{skill}</span>
                    ))}
                  </div>
                  <p className="mb-0 text-dark mt-3">
                    Verified :<span className={`badge bg-${user.isVerified ? 'success' : 'secondary'}-subtle text-${user.isVerified ? 'success' : 'secondary'} ms-1`}>{user.isVerified ? 'Yes' : 'No'}</span>
                  </p>
                </div>
              </Col>
              <Col lg={6}>
                <div className="border p-3 rounded">
                  <CardTitle as={'h4'}>Interests</CardTitle>
                  <div className="d-flex gap-2 flex-wrap mt-3">
                    {skills.slice(4, 8).length > 0 ? skills.slice(4, 8).map((skill: string, idx: number) => (
                      <span key={idx} className="badge bg-body text-muted px-2 py-1 fs-12">#{skill}</span>
                    )) : (
                      <span className="badge bg-body text-muted px-2 py-1 fs-12">#Networking</span>
                    )}
                  </div>
                  <p className="mb-0 text-dark mt-3">
                    Active Status :<span className="badge bg-success-subtle text-success ms-1">Yes</span>
                  </p>
                </div>
              </Col>
            </Row>
            <CardTitle as={'h4'}>Core Skills :</CardTitle>
            <Row className="mt-2 text-capitalize">
              {skills.slice(0, 3).map((skill: string, idx: number) => (
                <Col lg={4} key={idx}>
                  <div className="d-flex align-items-center justify-content-satrt gap-2">
                    <ul className="d-flex text-warning m-0 fs-20 list-unstyled ">
                      {Array.from({ length: 5 - idx }).map((_, i) => (
                        <li key={i} className="icons-center">
                          <IconifyIcon icon="bxs:star" />
                        </li>
                      ))}
                    </ul>
                    <p className="fw-medium mb-0 text-dark fs-15">{skill}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </CardBody>
        </Card>
      </Col>
      <Col xl={4} lg={5}>
        <Row>
          <Col lg={6}>
            <Card>
              <CardBody className="text-center">
                <div className="avatar bg-info d-flex align-items-center justify-content-center rounded mx-auto mb-2">
                  <IconifyIcon icon="solar:cup-star-bold" className="fs-34 text-white" />
                </div>
                <h3 className="mb-1">{(user as any).achievementsCount || 0}</h3>
                <p className="mb-0 fw-semibold fs-16">Achievements</p>
              </CardBody>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <CardBody className="text-center">
                <div className="avatar bg-info d-flex align-items-center justify-content-center rounded mx-auto mb-2">
                  <IconifyIcon icon="solar:medal-star-circle-bold-duotone" className="fs-34 text-white" />
                </div>
                <h3 className="mb-1">{(user as any).projectsCount || 0}</h3>
                <p className="mb-0 fw-semibold fs-16">Projects</p>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <Card className="overflow-hidden z-1">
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
              https://screensy.com/profile/{user.id}
              <Link href="" className="ms-auto fs-4" onClick={(e) => {
                e.preventDefault();
                navigator.clipboard.writeText(`https://screensy.com/profile/${user.id}`);
              }}>
                <IconifyIcon icon="bx:copy" />
              </Link>
            </p>
          </CardBody>
        </Card>
      </Col>
    </Row>
  )
}

export default ProfileAbout
