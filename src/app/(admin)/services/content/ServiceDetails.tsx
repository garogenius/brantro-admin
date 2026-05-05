"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { currency } from "@/context/constants";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { Card, CardBody, CardFooter, Col, Row, Spinner, Badge } from "react-bootstrap";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import { formatUrl } from "@/types/utils";
import useServices from "@/hooks/useServices";
import ServiceDetailsShimmer from "./components/ServiceDetailsShimmer";
import { UserAPI } from "@/lib/api/user.api";
import useReviews from "@/hooks/useReviews";

const ServiceDetails = ({ id }: { id: number }) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const { getServiceById, deleteService, service, fetching, loading } = useServices();
  const [creator, setCreator] = useState<any | null>(null);
  const { analytics, getAnalytics } = useReviews();

  useEffect(() => {
    getServiceById(id);
  }, [id, getServiceById]);

  useEffect(() => {
    if (id) {
      getAnalytics({ targetType: "SERVICE", targetId: id });
    }
  }, [id, getAnalytics]);

  useEffect(() => {
    const createdById = (service as any)?.createdById;
    if (createdById) {
      (async () => {
        try {
          const res = await UserAPI.detail(Number(createdById));
          if (res?.success) setCreator(res.payload);
        } catch (e) {
          // ignore
        }
      })();
    }
  }, [service?.id]);

  const avgRating = useMemo(() => {
    return Number(analytics?.averageRating ?? (service as any)?.averageRating ?? 0);
  }, [analytics, service]);

  const totalReviews = useMemo(() => {
    return Number(analytics?.totalReviews ?? (service as any)?.ratingCount ?? 0);
  }, [analytics, service]);

  const totalLikes = useMemo(() => {
    return Number((service as any)?.totalLikes ?? 0);
  }, [service]);

  // Loading
  if (fetching) return <ServiceDetailsShimmer />;

  // Not found
  if (!service) return <EmptyState title="Service" message="Service not found" />;

  return (
    <>
      {/* Delete confirm */}
      <ConfirmModal
        show={showConfirm}
        title="Delete Service?"
        message="Are you sure you want to delete this service? This action cannot be undone."
        onConfirm={() => {
          deleteService(id);
          setShowConfirm(false);
        }}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />

      <div className="container">
        <Row>
          {/* LEFT: Thumbnail + meta */}
          <Col lg={4}>
            <Card>
              <CardBody className="text-start">
                <div className="position-relative w-100 overflow-hidden rounded bg-light shadow-sm" style={{ height: '300px' }}>
                  <Image
                    src={service.thumbnail ? `${formatUrl(service.thumbnail)}` : '/favicon.png'}
                    alt={service.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                <div className="mt-3 d-flex gap-2 flex-wrap align-items-center">
                  <Badge bg="info">{service.type}</Badge>
                  {(service as any)?.status && (
                    <Badge bg={(service as any).status === "ACTIVE" ? "success" : "secondary"}>
                      {(service as any).status}
                    </Badge>
                  )}
                </div>

                <div className="mt-2">
                  {service.tags && (Array.isArray(service.tags) ? service.tags : service.tags.split(",")).map((t: string, idx: number) => (
                    <Badge key={idx} bg="light" text="dark" className="me-1">
                      #{String(t).trim()}
                    </Badge>
                  ))}
                </div>

                {/* Creator */}
                {(creator || (service as any)?.createdById) && (
                  <div className="mt-3">
                    <p className="fw-medium mb-1">Created By</p>
                    {creator ? (
                      <div className="d-flex align-items-center gap-2">
                        <span className="avatar-sm rounded-circle bg-primary-subtle d-inline-flex align-items-center justify-content-center text-primary fw-bold">
                          {String(creator?.firstName || creator?.name || "?").charAt(0)}
                        </span>
                        <div>
                          <div className="text-dark fw-medium">
                            {(creator?.firstName || "") + " " + (creator?.lastName || "") || creator?.name || "User"}
                          </div>
                          <div className="text-muted small">{creator?.email || creator?.username || ""}</div>
                          {creator?.role && (
                            <div className="mt-1"><span className="badge bg-light text-dark">{String(creator.role).toUpperCase()}</span></div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="text-muted">User ID: {(service as any)?.createdById}</div>
                    )}
                  </div>
                )}
              </CardBody>

              <CardFooter className="border-top">
                <Row className="g-2">
                  <Col lg={5}>
                    <Link
                      href={`/services/update/${id}`}
                      className="btn d-flex align-items-center justify-content-center gap-2 w-100"
                      style={{
                        backgroundColor: '#003380',
                        borderColor: '#003380',
                        color: '#ffffff',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#002966';
                        e.currentTarget.style.borderColor = '#002966';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#003380';
                        e.currentTarget.style.borderColor = '#003380';
                      }}
                    >
                      <IconifyIcon icon="bx:edit" className="fs-18" /> Update
                    </Link>
                  </Col>
                  <Col lg={5}>
                    <button onClick={() => setShowConfirm(true)} className="btn btn-light d-flex align-items-center justify-content-center gap-2 w-100">
                      <IconifyIcon icon="bx:trash" className="fs-18" />
                      Delete
                    </button>
                  </Col>
                  <Col lg={2}>
                    <button type="button" className="btn btn-soft-danger btn-sm d-inline-flex align-items-center justify-content-center fs-20 rounded w-100">
                      <IconifyIcon width={20} height={20} icon="solar:heart-broken" />
                    </button>
                  </Col>
                </Row>
              </CardFooter>
            </Card>

            {/* Reviews Summary */}
            <Card className="mt-3">
              <CardBody>
                <h4 className="mb-0 text-dark fw-medium text-center">Reviews Summary</h4>
                <div className="p-2 d-flex gap-3 bg-light align-items-center justify-content-center mt-3 rounded">
                  <ul className="d-flex text-warning m-0 fs-24 list-unstyled">
                    {Array.from({ length: 5 }).map((_, index) => {
                      const full = index + 1 <= Math.floor(avgRating);
                      const half = !full && index < avgRating;
                      return (
                        <li key={index}>
                          <IconifyIcon icon={full ? 'bxs:star' : half ? 'bxs:star-half' : 'bx:star'} />
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mb-0 text-dark fw-medium fs-16">{avgRating.toFixed(1)} Out of 5</p>
                </div>
                <p className="text-primary mt-2 fw-medium text-center">Based on {totalReviews.toLocaleString()} Review{totalReviews === 1 ? '' : 's'}</p>
                <div className="my-3">
                  {[
                    { star: 5, count: Number(analytics?.fiveStar ?? 0) },
                    { star: 4, count: Number(analytics?.fourStar ?? 0) },
                    { star: 3, count: Number(analytics?.threeStar ?? 0) },
                    { star: 2, count: Number(analytics?.twoStar ?? 0) },
                    { star: 1, count: Number(analytics?.oneStar ?? 0) },
                  ].map((item) => {
                    const pct = totalReviews > 0 ? Math.min(100, Math.round((item.count / totalReviews) * 100)) : 0;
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
              </CardBody>
            </Card>
          </Col>

          {/* RIGHT: Details */}
          <Col lg={8}>
            <Card>
              <CardBody>
                {/* Title */}
                <h3 className="fw-bold text-dark">{service.title}</h3>

                {/* Price + Duration */}
                <h4 className="fw-medium my-3">
                  {currency}
                  {Number(service.price).toLocaleString()}
                  {service.discount && service.discount > 0 && (
                    <span className="text-danger ms-2">
                      <del className="text-muted">{currency}{(Number(service.price) + Number(service.discount)).toLocaleString()}</del>
                      {' '}-{currency}{Number(service.discount).toLocaleString()} discount
                    </span>
                  )}
                  {service.pricingUnit ? (
                    <small className="text-muted ms-2">/ {service.pricingUnit}</small>
                  ) : (
                    <small className="text-muted ms-2">/ {service.deliveryTime || service.durationDays} {service.deliveryTimeUnit || 'days'}</small>
                  )}
                </h4>

                {/* Description */}
                {service.description && (
                  <>
                    <h4 className="text-dark fw-medium mt-3">Description</h4>
                    <div className="text-muted" dangerouslySetInnerHTML={{ __html: service.description || "" }} />
                  </>
                )}

                {/* Pricing Details */}
                <div className="mt-4">
                  <Row className="g-2">
                    {service.deliveryDays && (
                      <Col md={6}>
                        <div className="p-3 border rounded bg-light-subtle">
                          <div className="text-muted small mb-1">Delivery Days</div>
                          <div className="fw-medium">{service.deliveryDays}</div>
                        </div>
                        <div className="fw-medium">{service.deliveryTime} {service.deliveryTimeUnit}</div>
                      </Col>
                    )}
                    {service.revisionCount !== undefined && service.revisionCount !== null && (
                      <Col md={6}>
                        <div className="p-3 border rounded bg-light-subtle">
                          <div className="text-muted small mb-1">Revision Count</div>
                          <div className="fw-medium">{service.revisionCount}</div>
                        </div>
                      </Col>
                    )}
                  </Row>
                </div>

                {/* Delivery Formats */}
                {service.deliveryFormats && service.deliveryFormats.length > 0 && (
                  <div className="mt-4">
                    <h5 className="fw-medium mb-2">Delivery Formats</h5>
                    <div className="d-flex flex-wrap gap-2">
                      {service.deliveryFormats.map((format, idx) => (
                        <Badge key={idx} bg="info" className="px-3 py-2">
                          {format}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features */}
                {service.features && (Array.isArray(service.features) ? service.features.length > 0 : service.features.trim()) && (
                  <div className="mt-4">
                    <h5 className="fw-medium mb-2">Features</h5>
                    <ul className="list-unstyled">
                      {(Array.isArray(service.features) ? service.features : (service.features as string).split(',').map((f: string) => f.trim())).map((feature: string, idx: number) => (
                        <li key={idx} className="d-flex align-items-start gap-2 mb-2">
                          <IconifyIcon icon="bx:check-circle" className="text-success mt-1" />
                          <span className="text-muted">{String(feature).trim()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Requirements */}
                {service.requirements && (Array.isArray(service.requirements) ? service.requirements.length > 0 : String(service.requirements).trim()) && (
                  <div className="mt-4">
                    <h5 className="fw-medium mb-2">Requirements</h5>
                    <ul className="list-unstyled">
                      {(Array.isArray(service.requirements) ? service.requirements : String(service.requirements).split(',').map(r => r.trim())).map((requirement, idx) => (
                        <li key={idx} className="d-flex align-items-start gap-2 mb-2">
                          <IconifyIcon icon="bx:info-circle" className="text-primary mt-1" />
                          <span className="text-muted">{String(requirement).trim()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* New Fields Grid */}
                <Row className="mt-4 g-2">
                  {service.estimatedReach !== undefined && service.estimatedReach !== null && (
                    <Col md={6}>
                      <div className="p-3 border rounded bg-light-subtle h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="text-primary fs-20" />
                          <div className="text-muted small">Estimated Reach</div>
                        </div>
                        <div className="fw-semibold fs-5">{Number(service.estimatedReach).toLocaleString()}</div>
                      </div>
                    </Col>
                  )}
                  {service.coverageAreas && service.coverageAreas.length > 0 && (
                    <Col md={6}>
                      <div className="p-3 border rounded bg-light-subtle h-100">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <IconifyIcon icon="solar:map-point-bold-duotone" className="text-primary fs-20" />
                          <div className="text-muted small">Coverage Areas</div>
                        </div>
                        <div className="d-flex flex-wrap gap-1 mt-2">
                          {service.coverageAreas.map((area, idx) => (
                            <Badge key={idx} bg="primary-subtle" className="text-primary border border-primary-subtle">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Col>
                  )}
                </Row>

                {/* Specifications */}
                {service.specifications && (
                  <div className="mt-4">
                    <h5 className="fw-medium mb-2">Specifications</h5>
                    <div className="text-muted p-3 border rounded bg-light-subtle" dangerouslySetInnerHTML={{ __html: service.specifications }} />
                  </div>
                )}

                {/* Gallery */}
                {service.gallery && service.gallery.length > 0 && (
                  <div className="mt-4">
                    <h5 className="fw-medium mb-3">Gallery</h5>
                    <Row className="g-2">
                      {service.gallery.map((imageUrl, idx) => (
                        <Col md={4} key={idx}>
                          <div className="position-relative border rounded overflow-hidden shadow-sm" style={{ aspectRatio: '16/9' }}>
                            <Image
                              src={formatUrl(imageUrl)}
                              alt={`Gallery ${idx + 1}`}
                              fill
                              className="object-fit-cover"
                            />
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </div>
                )}

                {/* Sample URL */}
                {service.sampleUrl && (
                  <div className="mt-4">
                    <h5 className="fw-medium mb-2">Sample URL</h5>
                    {(() => {
                      const sampleUrl = formatUrl(service.sampleUrl);
                      const sampleName = (sampleUrl.split('/').pop() || sampleUrl).split('?')[0];
                      return (
                        <div className="d-flex align-items-center justify-content-between p-3 border rounded bg-light-subtle">
                          <div className="d-flex align-items-center gap-3 flex-grow-1 overflow-hidden">
                            <span className="avatar-sm rounded bg-secondary-subtle d-inline-flex align-items-center justify-content-center text-secondary">
                              <IconifyIcon icon="solar:link-bold-duotone" className="fs-20" />
                            </span>
                            <div className="text-truncate">
                              <div className="fw-medium text-dark text-truncate" title={sampleName}>{sampleName}</div>
                              <Link href={sampleUrl} target="_blank" className="small text-muted text-truncate d-block" title={sampleUrl}>
                                {sampleUrl}
                              </Link>
                            </div>
                          </div>
                          <div className="d-flex gap-2 ms-3">
                            <button
                              type="button"
                              className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1"
                              onClick={() => navigator.clipboard.writeText(sampleUrl)}
                            >
                              <IconifyIcon icon="bx:copy" /> Copy
                            </button>
                            <a
                              href={sampleUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                            >
                              <IconifyIcon icon="bxs:download" /> Open
                            </a>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Meta info hidden as requested */}

                {/* Update history hidden as requested */}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default ServiceDetails;
