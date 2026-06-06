import qrCodeImg from '@/assets/images/qr-code.png'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Modal, Button, Form } from 'react-bootstrap'
import { UserModel } from '@/types/user.model'
import { useState, useEffect } from 'react'
import useProfile from '@/hooks/useProfile'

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
  if (user.role === 'CREATOR' && user.creativeInfo) {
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

export const ProfileAboutLeft = ({ user, isMine, userId, analytics }: ProfileAboutProps) => {
  const { updateProfile, loading } = useProfile()
  const additional = (user as any).additionalInfo || {};
  const displayBio = user.bio || additional.bio || (user as any).influencerInfo?.bio || (user as any).creativeInfo?.bio || (user as any).artistInfo?.bio || (user as any).ugcCreatorInfo?.bio || (user as any).designerInfo?.bio || '';

  const [showBioModal, setShowBioModal] = useState(false)
  const [bioText, setBioText] = useState(displayBio)

  useEffect(() => {
    setBioText(displayBio)
  }, [displayBio])

  const getSkills = () => {
    const additional = (user as any).additionalInfo || {};
    if (additional.contentFormats) return additional.contentFormats;
    if (additional.skills) return additional.skills;
    if (additional.genres) return additional.genres;

    // Fallbacks
    const other = (user as any).additionalInfo || (user as any).artistInfo || (user as any).influencerInfo || (user as any).creativeInfo || (user as any).ugcCreatorInfo || {};
    if (other.genres) return other.genres;
    if (other.skills) return other.skills;
    if (other.contentFormats) return other.contentFormats;
    if ((user as any).influencerInfo?.contentFormats) return (user as any).influencerInfo.contentFormats;
    if ((user as any).creativeInfo?.skills) return (user as any).creativeInfo.skills;
    if ((user as any).artistInfo?.genres) return (user as any).artistInfo.genres;
    if ((user as any).ugcCreatorInfo?.skills) return (user as any).ugcCreatorInfo.skills;
    if ((user as any).ugcCreatorInfo?.contentFormats) return (user as any).ugcCreatorInfo.contentFormats;
    return [];
  };

  const skills = getSkills();

  const [showSkillsModal, setShowSkillsModal] = useState(false)
  const [skillsList, setSkillsList] = useState<string[]>([])
  const [newSkill, setNewSkill] = useState('')

  const handleUpdateBio = async () => {
    const success = await updateProfile(user.id, { bio: bioText })
    if (success) {
      setShowBioModal(false)
    }
  }

  const handleOpenSkillsModal = () => {
    setSkillsList([...skills]);
    setNewSkill('');
    setShowSkillsModal(true);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skillsList.includes(newSkill.trim())) {
      setSkillsList([...skillsList, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkillsList(skillsList.filter((s) => s !== skillToRemove));
  };

  const handleSaveSkills = async () => {
    let payload: any = {};
    const userAdd = (user as any).additionalInfo || {};
    if (user.role === 'INFLUENCER') {
      const influencerAdd = user.influencerInfo || {};
      payload = { 
        additionalInfo: { ...userAdd, contentFormats: skillsList },
        influencerInfo: { ...influencerAdd, contentFormats: skillsList }
      };
    } else if (user.role === 'CREATIVE' || user.role === 'CREATOR') {
      const creativeAdd = user.creativeInfo || {};
      payload = { 
        additionalInfo: { ...userAdd, skills: skillsList },
        creativeInfo: { ...creativeAdd, skills: skillsList }
      };
    } else if (user.role === 'UGC_CREATOR') {
      const ugcAdd = user.ugcCreatorInfo || {};
      payload = { 
        additionalInfo: { ...userAdd, skills: skillsList },
        ugcCreatorInfo: { ...ugcAdd, skills: skillsList }
      };
    } else if (user.role === 'ARTIST') {
      const artistAdd = user.artistInfo || {};
      payload = { 
        additionalInfo: { ...userAdd, genres: skillsList },
        artistInfo: { ...artistAdd, genres: skillsList }
      };
    } else {
      const otherAdd = (user as any).artistInfo || (user as any).creativeInfo || (user as any).influencerInfo || (user as any).ugcCreatorInfo || {};
      payload = { 
        additionalInfo: { ...userAdd, genres: skillsList },
        artistInfo: { ...otherAdd, genres: skillsList }
      };
    }

    const success = await updateProfile(user.id, payload);
    if (success) {
      setShowSkillsModal(false);
    }
  };

  const detailedInfoItems = [
    { label: 'Primary Profession', value: additional.primaryProfession || (user.role === 'ARTIST' ? 'Actor' : null) },
    { label: 'Specialization', value: additional.specialization },
    { label: 'Experience', value: additional.yearsOfExperience ? `${additional.yearsOfExperience} Years` : additional.experienceLevel },
    { label: 'Productions', value: additional.numberOfProductions },
    { label: 'Management', value: additional.managementType },
    { label: 'Availability', value: additional.availabilityType },
    { label: 'Email Address', value: user.emailAddress },
    { label: 'Phone Number', value: user.phoneNumber },
    { label: 'Total Ad Slots', value: user.totalAdSlots ? `${user.totalAdSlots} Slots` : null },
    { label: 'Location', value: (user.city || user.state || user.country) ? `${[user.city, user.state, user.country].filter(Boolean).join(', ')}` : null },
    { label: 'Street Address', value: user.address },
  ].filter(item => item.value);

  const hasDetailedInfo = detailedInfoItems.length > 0 || !!additional.portfolioLink;

  const displayName = additional?.businessName || additional?.displayName || additional?.stageName || user.name;
  const profileUrl = `https://brantro.com/u/${displayName?.toLowerCase().replace(/\s+/g, '-') || user.id}`;


  const isAdmin = user.role?.toUpperCase() === 'ADMIN' || user.role?.toUpperCase() === 'SUPER_ADMIN';

  return (
    <>
      
{!isAdmin && (
          <Card>
            <CardHeader className="d-flex justify-content-between align-items-center">
              <CardTitle as={'h4'} className="mb-0">About</CardTitle>
              {isMine && (
                <button 
                  className="btn btn-sm btn-soft-primary d-flex align-items-center gap-1"
                  onClick={() => setShowBioModal(true)}
                >
                  <IconifyIcon icon="solar:pen-2-bold" /> Edit
                </button>
              )}
            </CardHeader>
            <CardBody>
              <div className="position-relative">
                <p className="text-muted">
                  {displayBio || "No bio available. Add a bio to tell people more about yourself."}
                  {!displayBio && isMine && (
                    <button 
                      className="btn btn-link p-0 ms-1 text-primary text-decoration-none d-inline-flex align-items-center gap-1"
                      onClick={() => setShowBioModal(true)}
                    >
                      <IconifyIcon icon="solar:add-circle-bold" /> Add Description
                    </button>
                  )}
                </p>
              </div>

              <RoleInfo user={user} />

              <div className="d-flex align-items-center justify-content-between mt-4">
                <CardTitle as={'h4'} className="mb-0">Core Skills :</CardTitle>
                {isMine && (
                  <button 
                    className="btn btn-sm btn-soft-primary d-flex align-items-center gap-1"
                    onClick={handleOpenSkillsModal}
                  >
                    <IconifyIcon icon="solar:add-circle-bold" /> Add / Edit Skills
                  </button>
                )}
              </div>
              <div className="d-flex flex-wrap gap-2 mt-2">
                {skills.length > 0 ? (
                  skills.map((skill: string, idx: number) => (
                    <span key={idx} className="badge bg-primary-subtle text-primary px-3 py-2 fs-14 text-capitalize">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-muted small">No skills added yet</span>
                )}
              </div>

            </CardBody>
          </Card>
        )}

        {/* User Detailed Information */}
        {hasDetailedInfo && (
          <Card className={isAdmin ? "mt-0" : "mt-4"}>
            <CardHeader>
              <CardTitle as={'h4'}>Detailed Information</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="gy-3">
                {detailedInfoItems.map((item, idx) => (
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
        )}


        {/* Reviews Section */}
        <div className="mt-4">
          <Review fullWidth targetType={(user.role === 'HOST' ? 'HOST' : (user.role === 'CREATOR' || user.role === 'CREATOR' ? 'CREATOR' : 'USER'))} targetId={user.id} />
        </div>

      <Modal show={showBioModal} onHide={() => setShowBioModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Bio</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              value={bioText}
              onChange={(e) => setBioText(e.target.value)}
              placeholder="Tell people about yourself..."
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowBioModal(false)}>
            Cancel
          </Button>
          <Button 
            style={{ backgroundColor: '#003380', borderColor: '#003380' }}
            onClick={handleUpdateBio}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showSkillsModal} onHide={() => setShowSkillsModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Manage Skills / Genres</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Add New Skill or Genre</Form.Label>
            <div className="d-flex gap-2">
              <Form.Control
                type="text"
                placeholder="e.g. Video Editing, Content Strategy, Afrobeats"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
              />
              <Button 
                className="flex-shrink-0 px-4"
                style={{ backgroundColor: '#003380', borderColor: '#003380', minWidth: '80px' }}
                onClick={handleAddSkill}
              >
                Add
              </Button>
            </div>
          </Form.Group>

          <Form.Label className="fw-semibold">Current Skills</Form.Label>
          <div className="d-flex flex-wrap gap-2 p-3 border rounded bg-light" style={{ minHeight: '80px', maxHeight: '200px', overflowY: 'auto' }}>
            {skillsList.length > 0 ? (
              skillsList.map((skill, idx) => (
                <span key={idx} className="badge bg-primary-subtle text-primary px-3 py-2 fs-13 d-flex align-items-center gap-1 text-capitalize">
                  {skill}
                  <button
                    type="button"
                    className="btn-close fs-10 ms-1"
                    aria-label="Remove"
                    onClick={() => handleRemoveSkill(skill)}
                    style={{ filter: 'none', backgroundSize: '10px' }}
                  />
                </span>
              ))
            ) : (
              <span className="text-muted small my-auto mx-2">No skills added yet. Use the input above to add some.</span>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowSkillsModal(false)}>
            Cancel
          </Button>
          <Button 
            style={{ backgroundColor: '#003380', borderColor: '#003380' }}
            onClick={handleSaveSkills}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export const ProfileAboutRight = ({ user, isMine, userId, analytics }: ProfileAboutProps) => {
  const additional = (user as any).additionalInfo || {};
  const displayName = additional?.businessName || additional?.displayName || additional?.stageName || user.name;
  const profileUrl = `https://brantro.com/u/${displayName?.toLowerCase().replace(/\s+/g, '-') || user.id}`;

  return (
<>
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
</>
)}
