"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useUsers from "@/hooks/useUsers";
import type { UserModel } from "@/types/user.model";
import EditUserModal, { type EditUserValues } from "@/app/(admin)/users/content/components/EditUserModal";
import ConfirmModal from "@/components/modals/ConfirmModal";
import UserDetailsShimmer from "@/app/(admin)/users/content/components/UserDetailsShimmer";
import { currency } from "@/context/constants";
import useReviews from "@/hooks/useReviews";
import Review from "@/app/(admin)/templates/content/components/Review";

const UserDetails = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { getUserDetail, updateUserStatus, deleteUser, loading, fetching } = useUsers();
  const { analytics, getAnalytics } = useReviews();

  const [user, setUser] = useState<UserModel | null>(null);
  const [rawPayload, setRawPayload] = useState<any>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const run = async () => {
      if (!params?.id) return;
      const idNum = Number(params.id);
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
          country: res.payload.country,
          state: res.payload.state,
          city: res.payload.city,
          address: res.payload.address,
          isVerified: !!res.payload.isVerified,
          status: res.payload.status,
          lastLoginAt: res.payload.lastLoginAt,
          referredId: res.payload.referredId,
          createdAt: res.payload.createdAt,
          updatedAt: res.payload.updatedAt,
        });
      }
    };
    run();
  }, [params?.id, getUserDetail]);

  const roleTargetType = useMemo(() => {
    const role = (rawPayload?.role || (user?.role as any)) as string | undefined;
    if (role === 'DESIGNER') return 'DESIGNER';
    if (role === 'HOST') return 'HOST';
    return 'USER';
  }, [rawPayload?.role, user?.role]);

  useEffect(() => {
    if (!params?.id) return;
    const idNum = Number(params.id);
    if (Number.isNaN(idNum)) return;
    getAnalytics({ targetType: roleTargetType as any, targetId: idNum });
  }, [params?.id, getAnalytics, roleTargetType]);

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
        <Col xl={9} lg={8}>
          <Card className="overflow-hidden">
            <CardBody>
              <div className="bg-primary profile-bg rounded-top position-relative mx-n3 mt-n3">
                <div className="position-absolute top-100 start-0 translate-middle ms-5 border border-light border-3 rounded-circle overflow-hidden" style={{ width: 88, height: 88 }}>
                  {user.avatarUrl ? (
                    <Image src={user.avatarUrl} alt={user.name} width={88} height={88} />
                  ) : (
                    <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-light-subtle">
                      <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-28" />
                    </div>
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
                {(priceNumber !== null || pricingModel) && (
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
                    </div>
                  </div>
                )}
              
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
            <Card className="mt-3">
              <CardHeader>
                <CardTitle as={"h4"}>Additional Information</CardTitle>
              </CardHeader>
              <CardBody>
                {bioText && (
                  <div className="mb-3">
                    <p className="mb-1 fw-medium">Bio</p>
                    <p className="mb-0 text-muted">{bioText}</p>
                  </div>
                )}
                {experienceLevel && (
                  <div className="mb-3">
                    <p className="mb-1 fw-medium">Experience level</p>
                    <span className="badge bg-info-subtle text-info">{experienceLevel}</span>
                  </div>
                )}
                {skillTags.length > 0 && (
                  <div className="mb-3">
                    <p className="mb-1 fw-medium">Skills</p>
                    <div className="d-flex flex-wrap gap-2">
                      {skillTags.map((tag) => (
                        <span key={tag} className="badge bg-primary-subtle text-primary">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
                {portfolioUrl && (
                  <div className="mb-3">
                    <p className="mb-1 fw-medium">Portfolio</p>
                    <Link href={portfolioUrl} target="_blank" className="link-primary">
                      {portfolioUrl}
                    </Link>
                  </div>
                )}
                {/* {(priceNumber !== null || pricingModel) && (
                  <div className="mb-3 d-flex align-items-center gap-2 flex-wrap">
                    {priceNumber !== null && (
                      <h5 className="mb-0" style={{ color: '#ff6c2f' }}>
                        {currency}
                        {priceNumber.toLocaleString()}
                      </h5>
                    )}
                    {pricingModel && (
                      <span className="badge bg-secondary-subtle text-secondary">{pricingModel}</span>
                    )}
                  </div>
                )} */}
                <Row className="gy-2">
                  {Object.entries(additional)
                    .filter(([k]) => !['portfolioUrl', 'price', 'pricingModel', 'skillTags', 'bio', 'experienceLevel'].includes(k))
                    .map(([k, v]) => (
                    <Col md={6} key={k}>
                      <div className="d-flex justify-content-between border rounded p-2">
                        <span className="text-muted text-capitalize">{k.replace(/[A-Z]/g, (m) => " " + m.toLowerCase())}</span>
                        <span className="text-dark">{String(v ?? "-")}</span>
                      </div>
                    </Col>
                  ))}
                </Row>
              </CardBody>
            </Card>
          )}
          {/* Reviews list card occupies this space when additional info is absent too */}
          <Row className="mt-3">
            {params?.id && (
              <Review fullWidth targetType={roleTargetType as any} targetId={Number(params.id)} />
            )}
          </Row>
        </Col>

        <Col xl={3} lg={4}>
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
              <Button variant="primary" onClick={() => setShowEdit(true)}>Change Status</Button>
              <Button variant="soft-danger" onClick={() => setConfirmDelete(true)}>Delete User</Button>
            </CardFooter>
          </Card>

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
