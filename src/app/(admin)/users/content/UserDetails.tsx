"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useUsers from "@/hooks/useUsers";
import type { UserModel } from "@/types/user.model";
import EditUserModal, { type EditUserValues } from "@/app/(admin)/users/content/components/EditUserModal";
import EditUserProfileModal from "@/app/(admin)/users/content/components/EditUserProfileModal";
import ConfirmModal from "@/components/modals/ConfirmModal";
import UserDetailsShimmer from "@/app/(admin)/users/content/components/UserDetailsShimmer";
import { currency } from "@/context/constants";
import useReviews from "@/hooks/useReviews";
import Review from "@/app/(admin)/templates/content/components/Review";
import { formatUrl } from "@/types/utils";
import { formatPriceRange, getStatusBadge } from "@/utils/other";
import { getRandomAvatar, getRandomCover } from "@/utils/avatar";
import UserSocialAccounts from "@/app/(admin)/users/content/components/UserSocialAccounts";
import KycAdminUserCard from "@/app/(admin)/users/content/components/KycAdminUserCard";
import UserResourceActions from "@/app/(admin)/users/content/components/UserResourceActions";

const UserDetails = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const router = useRouter();
  const { getUserDetail, updateUser, updateUserStatus, deleteUser, loading, fetching } = useUsers();
  const { analytics, getAnalytics } = useReviews();

  const [user, setUser] = useState<UserModel | null>(null);
  const [rawPayload, setRawPayload] = useState<any>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const fallbackAvatar = useMemo(() => {
    if (!user) return null;
    return getRandomAvatar(user.id || user.name);
  }, [user]);

  const fallbackCover = useMemo(() => {
    if (!user) return null;
    return getRandomCover(user.id || user.name);
  }, [user]);

  useEffect(() => {
    const run = async () => {
      if (!id) return;
      const idNum = Number(id);
      const res = await getUserDetail(idNum);
      if (res?.success) {
        setRawPayload(res.payload);
        setUser({
          id: res.payload.id,
          name: res.payload.name,
          phoneNumber: res.payload.phoneNumber,
          emailAddress: res.payload.emailAddress,
          role: res.payload.role,
          authProvider: res.payload.authProvider,
          authToken: res.payload.authToken,
          avatarUrl: res.payload.avatarUrl,
          coverUrl: res.payload.coverUrl,
          country: res.payload.country,
          state: res.payload.state,
          city: res.payload.city,
          address: res.payload.address,
          isVerified: !!res.payload.isVerified,
          status: res.payload.status,
          lastLoginAt: res.payload.lastLoginAt,
          referredId: res.payload.referredId,
          priceRange: res.payload.priceRange,
          createdAt: res.payload.createdAt,
          updatedAt: res.payload.updatedAt,
        });
      }
    };
    run();
  }, [id, getUserDetail]);

  const roleTargetType = useMemo(() => {
    const role = (rawPayload?.role || (user?.role as any)) as string | undefined;
    if (role === 'DESIGNER' || role === 'CREATIVE') return 'DESIGNER';
    if (role === 'HOST') return 'HOST';
    return 'USER';
  }, [rawPayload?.role, user?.role]);

  useEffect(() => {
    if (!id) return;
    const idNum = Number(id);
    if (Number.isNaN(idNum)) return;
    getAnalytics({ targetType: roleTargetType as any, targetId: idNum });
  }, [id, getAnalytics, roleTargetType]);

  const statusVariant = useMemo(() => {
    if (user?.status === "ACTIVE") return "success";
    if (user?.status === "PENDING") return "warning";
    return "secondary";
  }, [user?.status]);

  const additional = useMemo(() => {
    return rawPayload?.additionalInfo || rawPayload?.advertiserInfo || rawPayload?.designerInfo || rawPayload?.locationOwnerInfo || null;
  }, [rawPayload]);

  const totalLikes: number = useMemo(() => {
    const v = (user as any)?.totalLikes ?? (rawPayload as any)?.totalLikes;
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }, [user, rawPayload]);

  const portfolioUrl: string | null = useMemo(() => {
    return (
      rawPayload?.designerInfo?.portfolioUrl ||
      additional?.portfolioUrl ||
      null
    );
  }, [rawPayload, additional]);

  const priceNumber: number | null = useMemo(() => {
    const raw = rawPayload?.designerInfo?.price ?? additional?.price;
    const n = Number(raw);
    return isNaN(n) ? null : n;
  }, [rawPayload, additional]);

  const pricingModel: string | null = useMemo(() => {
    return rawPayload?.designerInfo?.pricingModel ?? additional?.pricingModel ?? null;
  }, [rawPayload, additional]);

  const referredByName = useMemo(() => {
    const rb = rawPayload?.referredBy;
    if (!rb) return null;
    if (typeof rb === 'string') return rb.trim() || null;
    if (typeof rb === 'object') {
      return rb.name || rb.emailAddress || (rb.id != null ? String(rb.id) : null) || null;
    }
    return null;
  }, [rawPayload]);

  const skillTags: string[] = useMemo(() => {
    const raw = rawPayload?.designerInfo?.skillTags ?? additional?.skillTags;
    if (!raw || typeof raw !== 'string') return [];
    return raw
      .split(',')
      .map((t: string) => t.trim())
      .filter(Boolean);
  }, [rawPayload, additional]);

  const bioText: string | null = useMemo(() => {
    return rawPayload?.designerInfo?.bio ?? additional?.bio ?? null;
  }, [rawPayload, additional]);

  const experienceLevel: string | null = useMemo(() => {
    return rawPayload?.designerInfo?.experienceLevel ?? additional?.experienceLevel ?? null;
  }, [rawPayload, additional]);

  if (fetching && !user) {
    return <UserDetailsShimmer />;
  }

  if (!user) {
    return (
      <Card>
        <CardBody className="text-center py-5">
          <p className="mb-0">User not found</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <>
      <Row>
        <Col xl={8} lg={7}>
          <Card className="overflow-hidden">
            <CardBody>
              <div
                className="bg-primary profile-bg rounded-top position-relative mx-n3 mt-n3"
                style={{
                  backgroundImage: `url(${(user.coverUrl ? formatUrl(user.coverUrl) : fallbackCover?.src) || ''})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  minHeight: '150px',
                  height: 'clamp(150px, 20vw, 250px)'
                }}

              >
                <div className="position-absolute top-100 start-0 translate-middle ms-5 border border-light border-3 rounded-circle overflow-hidden" style={{ width: 88, height: 88 }}>
                  {user.avatarUrl ? (
                    <Image
                      src={formatUrl(user.avatarUrl)}
                      alt={user.name}
                      width={88}
                      height={88}
                      className="w-100 h-100 object-fit-cover"
                    />
                  ) : (
                    <Image
                      src={fallbackAvatar!}
                      alt={user.name}
                      width={88}
                      height={88}
                      className="w-100 h-100 object-fit-cover"
                    />
                  )}
                </div>
              </div>
              <div className="mt-5 d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div className="d-flex flex-column">
                  <h4 className="mb-1 d-flex align-items-center gap-2">
                    <span>{user.name}</span>
                    {user.isVerified && <IconifyIcon icon="bxs:badge-check" className="text-success" />}
                  </h4>
                  <p className="mb-1">{user.emailAddress}</p>
                  <span className="badge bg-primary-subtle text-primary">{user.role}</span>
                </div>
                {(priceNumber !== null || pricingModel || user.priceRange) && (
                  <div className="ms-auto text-end d-flex flex-column align-items-end">
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      {pricingModel && (
                        <span className="badge bg-secondary-subtle text-secondary">{pricingModel}</span>
                      )}
                      {priceNumber !== null && (
                        <span className="fw-semibold" style={{ color: '#ff6c2f' }}>
                          {currency}
                          {priceNumber.toLocaleString()}
                        </span>
                      )}
                      {user.priceRange && (
                        <div className="d-flex align-items-center gap-1 text-dark fw-medium small border rounded-pill px-2 py-1 bg-light">
                          <IconifyIcon icon="solar:tag-price-bold-duotone" className="text-secondary" />
                          {formatPriceRange(user.priceRange)}
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>

              <div className="mt-4">
                <UserResourceActions userId={user.id} />
              </div>

              <Row className="mt-3 gy-2">
                <Col lg={3} xs={6}>
                  <div className="d-flex align-items-center gap-2 border-end">
                    <div>
                      <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-28 text-primary" />
                    </div>
                    <div>
                      <h6 className="mb-1">Status</h6>
                      <span className={`badge bg-${statusVariant}-subtle text-${statusVariant}`}>{user.status}</span>
                    </div>
                  </div>
                </Col>
                <Col lg={3} xs={6}>
                  <div className="d-flex align-items-center gap-2">
                    <div>
                      <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-28 text-primary" />
                    </div>
                    <div>
                      <h6 className="mb-1">Joined</h6>
                      <p className="mb-0">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}</p>
                    </div>
                  </div>
                </Col>
              </Row>
            </CardBody>
          </Card>

          {additional && (
            <Card className="mt-3 border-0 shadow-sm">
              <CardHeader>
                <CardTitle as={"h4"}>Role-Specific Information</CardTitle>
              </CardHeader>
              <CardBody>
                {/* Display role-specific information based on role */}
                {(() => {
                  const role = user?.role || rawPayload?.role;

                  // Influencer
                  if (role === 'INFLUENCER') {
                    return (
                      <Row className="gy-3">
                        {additional.displayName && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:user-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Display Name</p>
                                <p className="text-dark fw-medium mb-0">{additional.displayName}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.primaryPlatform && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:monitor-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Primary Platform</p>
                                <p className="text-dark fw-medium mb-0">{additional.primaryPlatform}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contentCategory && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:tag-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Content Category</p>
                                <p className="text-dark fw-medium mb-0">{additional.contentCategory}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.niche && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:target-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Niche</p>
                                <p className="text-dark fw-medium mb-0">{additional.niche}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.audienceSizeRange && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Audience Size</p>
                                <p className="text-dark fw-medium mb-0">{additional.audienceSizeRange}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contentFormats && Array.isArray(additional.contentFormats) && additional.contentFormats.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-secondary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Content Formats</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.contentFormats.map((format: string, idx: number) => (
                                    <span key={idx} className="badge bg-primary-subtle text-primary small">{format}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.portfolioLink && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Portfolio</p>
                                <Link href={additional.portfolioLink} target="_blank" className="link-primary small">
                                  {additional.portfolioLink}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.availabilityType && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Availability</p>
                                <p className="text-dark fw-medium mb-0">{additional.availabilityType}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    );
                  }

                  // Artist
                  if (role === 'ARTIST') {
                    return (
                      <Row className="gy-3">
                        {additional.stageName && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:user-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Stage Name</p>
                                <p className="text-dark fw-medium mb-0">{additional.stageName}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.primaryProfession && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:case-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Profession</p>
                                <p className="text-dark fw-medium mb-0">{additional.primaryProfession}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.specialization && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:target-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Specialization</p>
                                <p className="text-dark fw-medium mb-0">{additional.specialization}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.genres && Array.isArray(additional.genres) && additional.genres.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:music-note-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Genres</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.genres.map((genre: string, idx: number) => (
                                    <span key={idx} className="badge small" style={{ backgroundColor: '#003380', color: '#fff' }}>{genre}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.yearsOfExperience && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Years of Experience</p>
                                <p className="text-dark fw-medium mb-0">{additional.yearsOfExperience} years</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.numberOfProductions && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-secondary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Number of Productions</p>
                                <p className="text-dark fw-medium mb-0">{additional.numberOfProductions}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.portfolioLink && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Portfolio</p>
                                <Link href={additional.portfolioLink} target="_blank" className="link-primary small">
                                  {additional.portfolioLink}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.availabilityType && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Availability</p>
                                <p className="text-dark fw-medium mb-0">{additional.availabilityType}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.managementType && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Management Type</p>
                                <p className="text-dark fw-medium mb-0">{additional.managementType}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    );
                  }

                  // Radio Station
                  if (role === 'RADIO_STATION') {
                    return (
                      <Row className="gy-3">
                        {additional.businessName && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:buildings-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Name</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessName}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessAddress && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Address</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessAddress}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.rcNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-text-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">RC Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.rcNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.tinNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">TIN Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.tinNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contactPhone && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:phone-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Contact Phone</p>
                                <p className="text-dark fw-medium mb-0">{additional.contactPhone}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessWebsite && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Website</p>
                                <Link href={additional.businessWebsite} target="_blank" className="link-primary small">
                                  {additional.businessWebsite}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.operatingRegions && Array.isArray(additional.operatingRegions) && additional.operatingRegions.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:map-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Operating Regions</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.operatingRegions.map((region: string, idx: number) => (
                                    <span key={idx} className="badge bg-info-subtle text-info small">{region}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.yearsOfOperation && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Years of Operation</p>
                                <p className="text-dark fw-medium mb-0">{additional.yearsOfOperation} years</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.broadcastBand && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:radio-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Broadcast Band</p>
                                <p className="text-dark fw-medium mb-0">{additional.broadcastBand}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.primaryLanguage && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:chat-round-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Primary Language</p>
                                <p className="text-dark fw-medium mb-0">{additional.primaryLanguage}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contentFocus && Array.isArray(additional.contentFocus) && additional.contentFocus.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-secondary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Content Focus</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.contentFocus.map((focus: string, idx: number) => (
                                    <span key={idx} className="badge bg-secondary-subtle text-secondary small">{focus}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.averageDailyListenership && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Average Daily Listenership</p>
                                <p className="text-dark fw-medium mb-0">{additional.averageDailyListenership.toLocaleString()}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    );
                  }

                  // TV Station
                  if (role === 'TV_STATION') {
                    return (
                      <Row className="gy-3">
                        {additional.businessName && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:buildings-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Name</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessName}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessAddress && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Address</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessAddress}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.rcNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-text-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">RC Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.rcNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.tinNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">TIN Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.tinNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contactPhone && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:phone-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Contact Phone</p>
                                <p className="text-dark fw-medium mb-0">{additional.contactPhone}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessWebsite && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Website</p>
                                <Link href={additional.businessWebsite} target="_blank" className="link-primary small">
                                  {additional.businessWebsite}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.operatingRegions && Array.isArray(additional.operatingRegions) && additional.operatingRegions.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:map-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Operating Regions</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.operatingRegions.map((region: string, idx: number) => (
                                    <span key={idx} className="badge bg-info-subtle text-info small">{region}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.broadcastType && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:tv-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Broadcast Type</p>
                                <p className="text-dark fw-medium mb-0">{additional.broadcastType}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.channelType && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:tv-minimalistic-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Channel Type</p>
                                <p className="text-dark fw-medium mb-0">{additional.channelType}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contentFocus && Array.isArray(additional.contentFocus) && additional.contentFocus.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Content Focus</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.contentFocus.map((focus: string, idx: number) => (
                                    <span key={idx} className="badge bg-danger-subtle text-danger small">{focus}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.averageDailyViewership && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Average Daily Viewership</p>
                                <p className="text-dark fw-medium mb-0">{additional.averageDailyViewership.toLocaleString()}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.yearsOfOperation && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-16 text-secondary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Years of Operation</p>
                                <p className="text-dark fw-medium mb-0">{additional.yearsOfOperation} years</p>
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    );
                  }

                  // Media House
                  if (role === 'MEDIA_HOUSE') {
                    return (
                      <Row className="gy-3">
                        {additional.businessName && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:buildings-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Name</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessName}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessAddress && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Address</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessAddress}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.rcNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-text-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">RC Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.rcNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.tinNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">TIN Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.tinNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contactPhone && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:phone-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Contact Phone</p>
                                <p className="text-dark fw-medium mb-0">{additional.contactPhone}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessWebsite && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Website</p>
                                <Link href={additional.businessWebsite} target="_blank" className="link-primary small">
                                  {additional.businessWebsite}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.operatingRegions && Array.isArray(additional.operatingRegions) && additional.operatingRegions.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:map-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Operating Regions</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.operatingRegions.map((region: string, idx: number) => (
                                    <span key={idx} className="badge bg-info-subtle text-info small">{region}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.mediaTypes && Array.isArray(additional.mediaTypes) && additional.mediaTypes.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:monitor-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Media Types</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.mediaTypes.map((type: string, idx: number) => (
                                    <span key={idx} className="badge bg-success-subtle text-success small">{type}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contentFocus && Array.isArray(additional.contentFocus) && additional.contentFocus.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Content Focus</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.contentFocus.map((focus: string, idx: number) => (
                                    <span key={idx} className="badge small" style={{ backgroundColor: '#003380', color: '#fff' }}>{focus}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.estimatedMonthlyReach && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Estimated Monthly Reach</p>
                                <p className="text-dark fw-medium mb-0">{additional.estimatedMonthlyReach.toLocaleString()}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.yearsOfOperation && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-16 text-secondary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Years of Operation</p>
                                <p className="text-dark fw-medium mb-0">{additional.yearsOfOperation} years</p>
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    );
                  }

                  // Producer
                  if (role === 'PRODUCER') {
                    return (
                      <Row className="gy-3">
                        {additional.businessName && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:buildings-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Name</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessName}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessAddress && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Business Address</p>
                                <p className="text-dark fw-medium mb-0">{additional.businessAddress}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.businessWebsite && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Website</p>
                                <Link href={additional.businessWebsite} target="_blank" className="link-primary small">
                                  {additional.businessWebsite}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.idType && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-text-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">ID Type</p>
                                <p className="text-dark fw-medium mb-0">{additional.idType}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.idNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">ID Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.idNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.tinNumber && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-secondary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">TIN Number</p>
                                <p className="text-dark fw-medium mb-0">{additional.tinNumber}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.serviceTypes && Array.isArray(additional.serviceTypes) && additional.serviceTypes.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:case-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Service Types</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.serviceTypes.map((type: string, idx: number) => (
                                    <span key={idx} className="badge bg-primary-subtle text-primary small">{type}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.yearsOfExperience && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Years of Experience</p>
                                <p className="text-dark fw-medium mb-0">{additional.yearsOfExperience} years</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.numberOfProductions && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Number of Productions</p>
                                <p className="text-dark fw-medium mb-0">{additional.numberOfProductions}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.portfolioLink && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Portfolio</p>
                                <Link href={additional.portfolioLink} target="_blank" className="link-primary small">
                                  {additional.portfolioLink}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    );
                  }

                  // UGC Creator
                  if (role === 'UGC_CREATOR') {
                    return (
                      <Row className="gy-3">
                        {additional.displayName && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:user-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Display Name</p>
                                <p className="text-dark fw-medium mb-0">{additional.displayName}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contentStyle && Array.isArray(additional.contentStyle) && additional.contentStyle.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-info" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Content Style</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.contentStyle.map((style: string, idx: number) => (
                                    <span key={idx} className="badge bg-info-subtle text-info small">{style}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.niches && Array.isArray(additional.niches) && additional.niches.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:tag-bold-duotone" className="fs-16 text-success" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Niches</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.niches.map((niche: string, idx: number) => (
                                    <span key={idx} className="badge bg-success-subtle text-success small">{niche}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.contentFormats && Array.isArray(additional.contentFormats) && additional.contentFormats.length > 0 && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-warning" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Content Formats</p>
                                <div className="d-flex flex-wrap gap-1 mt-1">
                                  {additional.contentFormats.map((format: string, idx: number) => (
                                    <span key={idx} className="badge small" style={{ backgroundColor: '#003380', color: '#fff' }}>{format}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.yearsOfExperience && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-16 text-danger" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Years of Experience</p>
                                <p className="text-dark fw-medium mb-0">{additional.yearsOfExperience} years</p>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.portfolioLink && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:link-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Portfolio</p>
                                <Link href={additional.portfolioLink} target="_blank" className="link-primary small">
                                  {additional.portfolioLink}
                                </Link>
                              </div>
                            </div>
                          </Col>
                        )}
                        {additional.availabilityType && (
                          <Col md={6}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-16 text-secondary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0">Availability</p>
                                <p className="text-dark fw-medium mb-0">{additional.availabilityType}</p>
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    );
                  }

                  // Advertiser - fallback to generic display
                  if (role === 'ADVERTISER') {
                    return (
                      <Row className="gy-3">
                        {Object.entries(additional)
                          .filter(([k, v]) => v != null && v !== '')
                          .map(([k, v]) => (
                            <Col md={6} key={k}>
                              <div className="d-flex align-items-start gap-2">
                                <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                  <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-primary" />
                                </div>
                                <div className="flex-grow-1">
                                  <p className="text-muted small mb-0 text-capitalize">{k.replace(/[A-Z]/g, (m) => " " + m.toLowerCase())}</p>
                                  <p className="text-dark fw-medium mb-0">
                                    {Array.isArray(v) ? (
                                      <div className="d-flex flex-wrap gap-1 mt-1">
                                        {v.map((item: string, idx: number) => (
                                          <span key={idx} className="badge bg-primary-subtle text-primary small">{item}</span>
                                        ))}
                                      </div>
                                    ) : (
                                      String(v)
                                    )}
                                  </p>
                                </div>
                              </div>
                            </Col>
                          ))}
                      </Row>
                    );
                  }

                  // Host - fallback to generic display
                  if (role === 'USER' || role === 'HOST') {
                    return (
                      <Row className="gy-3">
                        {Object.entries(additional)
                          .filter(([k, v]) => v != null && v !== '')
                          .map(([k, v]) => (
                            <Col md={6} key={k}>
                              <div className="d-flex align-items-start gap-2">
                                <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                  <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-primary" />
                                </div>
                                <div className="flex-grow-1">
                                  <p className="text-muted small mb-0 text-capitalize">{k.replace(/[A-Z]/g, (m) => " " + m.toLowerCase())}</p>
                                  <p className="text-dark fw-medium mb-0">
                                    {Array.isArray(v) ? (
                                      <div className="d-flex flex-wrap gap-1 mt-1">
                                        {v.map((item: string, idx: number) => (
                                          <span key={idx} className="badge bg-primary-subtle text-primary small">{item}</span>
                                        ))}
                                      </div>
                                    ) : (
                                      String(v)
                                    )}
                                  </p>
                                </div>
                              </div>
                            </Col>
                          ))}
                      </Row>
                    );
                  }

                  // Talent Manager - fallback to generic display
                  if (role === 'TALENT_MANAGER') {
                    return (
                      <Row className="gy-3">
                        {Object.entries(additional)
                          .filter(([k, v]) => v != null && v !== '')
                          .map(([k, v]) => (
                            <Col md={6} key={k}>
                              <div className="d-flex align-items-start gap-2">
                                <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                  <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-primary" />
                                </div>
                                <div className="flex-grow-1">
                                  <p className="text-muted small mb-0 text-capitalize">{k.replace(/[A-Z]/g, (m) => " " + m.toLowerCase())}</p>
                                  <p className="text-dark fw-medium mb-0">
                                    {Array.isArray(v) ? (
                                      <div className="d-flex flex-wrap gap-1 mt-1">
                                        {v.map((item: string, idx: number) => (
                                          <span key={idx} className="badge bg-primary-subtle text-primary small">{item}</span>
                                        ))}
                                      </div>
                                    ) : (
                                      String(v)
                                    )}
                                  </p>
                                </div>
                              </div>
                            </Col>
                          ))}
                      </Row>
                    );
                  }

                  // Generic fallback for any other role
                  return (
                    <Row className="gy-3">
                      {Object.entries(additional)
                        .filter(([k, v]) => v != null && v !== '')
                        .map(([k, v]) => (
                          <Col md={6} key={k}>
                            <div className="d-flex align-items-start gap-2">
                              <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                                <IconifyIcon icon="solar:document-bold-duotone" className="fs-16 text-primary" />
                              </div>
                              <div className="flex-grow-1">
                                <p className="text-muted small mb-0 text-capitalize">{k.replace(/[A-Z]/g, (m) => " " + m.toLowerCase())}</p>
                                <p className="text-dark fw-medium mb-0">
                                  {Array.isArray(v) ? (
                                    <div className="d-flex flex-wrap gap-1 mt-1">
                                      {v.map((item: string, idx: number) => (
                                        <span key={idx} className="badge bg-primary-subtle text-primary small">{item}</span>
                                      ))}
                                    </div>
                                  ) : (
                                    String(v)
                                  )}
                                </p>
                              </div>
                            </div>
                          </Col>
                        ))}
                    </Row>
                  );
                })()}
              </CardBody>
            </Card>
          )}
          {/* Reviews list card occupies this space when additional info is absent too */}
          <Row className="mt-3">
            {id && (
              <Review fullWidth targetType={roleTargetType as any} targetId={Number(id)} />
            )}
          </Row>
        </Col>

        <Col xl={4} lg={5}>
          <Card>
            <CardHeader>
              <CardTitle as={"h4"}>Personal Information</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:letter-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14">{user.emailAddress}</p>
              </div>
              {user.phoneNumber && (
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:outgoing-call-rounded-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">{user.phoneNumber}</p>
                </div>
              )}
              {user.address && (
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:point-on-map-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">{user.address}</p>
                </div>
              )}
              {(user.country || user.state || user.city) && (
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">{[user.country, user.state, user.city].filter(Boolean).join(', ')}</p>
                </div>
              )}
              {typeof user.referredId !== 'undefined' && user.referredId !== null && (
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:share-forward-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Referred ID: {user.referredId}</p>
                </div>
              )}
              {rawPayload?.referredById != null && (
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Referred By ID: {rawPayload.referredById}</p>
                </div>
              )}
              {referredByName && (
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:user-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Referred By: {referredByName}</p>
                </div>
              )}
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="bxs:badge-check" className={`fs-20 ${user.isVerified ? 'text-success' : 'text-muted'}`} />
                </div>
                <p className="mb-0 fs-14">Verified: {user.isVerified ? 'Yes' : 'No'}</p>
              </div>
              <div className="d-flex align-items-center gap-2">

              </div>
            </CardBody>
            <CardFooter className="d-grid gap-2">
              <Button variant="primary" onClick={() => setShowEditProfile(true)}>Edit Profile</Button>
              <Button variant="outline-primary" onClick={() => setShowEdit(true)}>Change Status</Button>
              <Button variant="soft-danger" onClick={() => setConfirmDelete(true)}>Delete User</Button>
            </CardFooter>
          </Card>

          <div className="mt-3">
            <KycAdminUserCard userId={user.id} />
          </div>

          {/* Reviews Summary */}
          <Card className="mt-3">
            <CardBody>
              {(() => {
                const avg = Number(analytics?.averageRating ?? (user as any)?.averageRating ?? 0);
                const total = Number(analytics?.totalReviews ?? (user as any)?.ratingCount ?? 0);
                return (
                  <>
                    <h4 className="mb-0 text-dark fw-medium text-center">Reviews Summary</h4>
                    <div className="p-2 d-flex gap-3 bg-light align-items-center justify-content-center mt-3 rounded">
                      <ul className="d-flex text-warning m-0 fs-24 list-unstyled">
                        {Array.from({ length: 5 }).map((_, index) => {
                          const full = index + 1 <= Math.floor(avg);
                          const half = !full && index < avg;
                          return (
                            <li key={index}>
                              <IconifyIcon icon={full ? 'bxs:star' : half ? 'bxs:star-half' : 'bx:star'} />
                            </li>
                          );
                        })}
                      </ul>
                      <p className="mb-0 text-dark fw-medium fs-16">{avg.toFixed(1)} Out of 5</p>
                    </div>
                    <p className="text-primary mt-2 fw-medium text-center">Based on {total.toLocaleString()} Review{total === 1 ? '' : 's'}</p>
                    <div className="my-3">
                      {[
                        { star: 5, count: Number(analytics?.fiveStar ?? 0) },
                        { star: 4, count: Number(analytics?.fourStar ?? 0) },
                        { star: 3, count: Number(analytics?.threeStar ?? 0) },
                        { star: 2, count: Number(analytics?.twoStar ?? 0) },
                        { star: 1, count: Number(analytics?.oneStar ?? 0) },
                      ].map((item) => {
                        const pct = total > 0 ? Math.min(100, Math.round((item.count / total) * 100)) : 0;
                        return (
                          <div className="d-flex align-items-center gap-3 my-2" key={item.star}>
                            <h6 className="mb-0 flex-shrink-0">{item.star}&nbsp;star :</h6>
                            <div className="w-100">
                              <div className="progress rounded" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                                <div className="progress-bar bg-warning" style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                            <span className="text-muted small flex-shrink-0" style={{ minWidth: 48, textAlign: 'right' }}>{item.count}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="text-center mt-2">
                      <span className="badge bg-light text-dark">Total Likes: {totalLikes.toLocaleString()}</span>
                    </div>
                  </>
                );
              })()}
            </CardBody>
          </Card>

          {/* Social Media Accounts */}
          {user.id && (
            <div className="mt-3">
              <UserSocialAccounts userId={user.id} />
            </div>
          )}
        </Col>
      </Row>



      <EditUserModal
        show={showEdit}
        onHide={() => setShowEdit(false)}
        loading={loading}
        initialValues={{ status: (user?.status as EditUserValues["status"]) || "ACTIVE", statusReason: "", statusRemark: "" }}
        onSubmit={async (vals: any) => {
          if (!user) return;
          await updateUserStatus(user.id, {
            status: vals.status,
            statusReason: vals.statusReason,
            statusRemark: vals.statusRemark,
          });
          setShowEdit(false);
        }}
      />

      <EditUserProfileModal
        show={showEditProfile}
        onHide={() => setShowEditProfile(false)}
        loading={loading}
        user={user}
        onSubmit={async (vals) => {
          if (!user) return;
          await updateUser(user.id, vals);
          // Refresh user data locally
          const res = await getUserDetail(user.id);
          if (res?.success) setUser(res.payload);
        }}
      />

      <ConfirmModal
        show={confirmDelete}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        confirmText="Delete"
        loading={loading}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={async () => {
          if (!user) return;
          await deleteUser(user.id);
          setConfirmDelete(false);
          router.push("/users");
        }}
      />
    </>
  );
};

export default UserDetails;
