"use client";

import Image from "next/image";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import {
  Card,
  CardBody,
  CardFooter,
  Carousel,
  CarouselItem,
  Col,
  Row,
} from "react-bootstrap";
import { useEffect, useState } from "react";
import useLocations from "@/hooks/useLocations";
import { formatCurrency, formatUrl, stripHtml } from "@/types/utils";
import { getStatusBadge } from "@/utils/other";
import LocationDetailsShimmer from "./components/LocationDetailsShimmer";
import useReviews from "@/hooks/useReviews";
import Review from "@/app/(admin)/templates/content/components/Review";

const LocationDetails = ({ id }: { id: number }) => {
  const { fetching, location, getScreenById, getLocationById } = useLocations();
  const [activeIndex, setActiveIndex] = useState(0);
  const { analytics, getAnalytics } = useReviews();

  useEffect(() => {
    // Try both endpoints to ensure details populate
    getScreenById(id);
    getLocationById(id);
  }, [id, getScreenById, getLocationById]);

  useEffect(() => {
    if (!id) return;
    getAnalytics({ targetType: "LOCATION", targetId: id });
  }, [id, getAnalytics]);

  const images: string[] = [];
  if (location?.thumbnail) images.push(formatUrl(location.thumbnail));
  if (location?.gallery && Array.isArray(location.gallery)) {
    location.gallery.forEach((img) => images.push(formatUrl(img)));
  }

  const handleSelect = (selectedIndex: number) => setActiveIndex(selectedIndex);

  const mapQuery = (() => {
    const lat = location?.latitude;
    const lng = location?.longitude;
    if (typeof lat === "number" && typeof lng === "number")
      return `${lat},${lng}`;
    const addr = [
      location?.address,
      location?.city,
      location?.state,
      location?.country,
    ]
      .filter(Boolean)
      .join(", ");
    return addr || "";
  })();

  const mapEmbedUrl = mapQuery
    ? `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
    : undefined;

  const mapViewUrl = mapQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
    : "#";

  if (fetching || !location) {
    return <LocationDetailsShimmer />;
  }

  const avgRating: number = Number(
    analytics?.averageRating ?? (location as any)?.averageRating ?? 0,
  );
  const totalReviews: number = Number(
    analytics?.totalReviews ?? (location as any)?.ratingCount ?? 0,
  );
  const totalLikes: number = Number((location as any)?.totalLikes ?? 0);

  return (
    <>
      <Row className="g-3">
        <Col md={5} lg={4}>
          <Card>
            <CardBody>
              <div
                id="carouselLocation"
                className="carousel slide carousel-fade"
                data-bs-ride="carousel"
              >
                <Carousel
                  activeIndex={activeIndex}
                  onSelect={handleSelect}
                  indicators={false}
                  className="carousel-inner"
                  role="listbox"
                >
                  {(images.length
                    ? images
                    : ["https://picsum.photos/seed/location-1/800/600"]
                  ).map((src, idx) => (
                    <CarouselItem key={idx}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt="location"
                        className="img-fluid bg-light rounded"
                      />
                    </CarouselItem>
                  ))}
                </Carousel>
              </div>

              {/* Map Embed */}
              <div className="mt-3">
                {mapEmbedUrl ? (
                  <>
                    {/* Mobile: 16x9 */}
                    <div className="ratio ratio-16x9 rounded overflow-hidden d-lg-none">
                      <iframe
                        src={mapEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                    {/* Desktop: 4x3 */}
                    <div className="ratio ratio-4x3 rounded overflow-hidden d-none d-lg-block">
                      <iframe
                        src={mapEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </>
                ) : (
                  <p className="text-muted mb-0">
                    Location coordinates or address not available for map
                    preview.
                  </p>
                )}
              </div>
            </CardBody>
            <CardFooter className="border-top">
              <Row className="g-2">
                <Col lg={5}>
                  <Link
                    href={mapViewUrl}
                    target="_blank"
                    className="btn btn-primary d-flex align-items-center justify-content-center gap-2 w-100 text-nowrap"
                  >
                    <IconifyIcon icon="bx:map" className="fs-18" /> View Map
                  </Link>
                </Col>
                <Col lg={5}>
                  <Link
                    href="#"
                    className="btn btn-light d-flex align-items-center justify-content-center gap-2 w-100 text-nowrap"
                  >
                    <IconifyIcon icon="bx:share-alt" className="fs-18" /> Share
                  </Link>
                </Col>
                <Col lg={2}>
                  <button
                    type="button"
                    className="btn btn-soft-danger btn-sm d-inline-flex align-items-center justify-content-center fs-20 rounded w-100"
                  >
                    <span>
                      <IconifyIcon
                        width={20}
                        height={20}
                        icon="solar:heart-broken"
                      />
                    </span>
                  </button>
                </Col>
              </Row>
            </CardFooter>
          </Card>

          {/* Reviews Summary */}
          <Card className="mt-3">
            <CardBody>
              <h4 className="mb-0 text-dark fw-medium text-center">
                Reviews Summary
              </h4>
              <div className="p-2 d-flex gap-3 bg-light align-items-center justify-content-center mt-3 rounded">
                <ul className="d-flex text-warning m-0 fs-24 list-unstyled">
                  {Array.from({ length: 5 }).map((_, index) => {
                    const full = index + 1 <= Math.floor(avgRating);
                    const half = !full && index < avgRating;
                    return (
                      <li key={index}>
                        <IconifyIcon
                          icon={
                            full
                              ? "bxs:star"
                              : half
                                ? "bxs:star-half"
                                : "bx:star"
                          }
                        />
                      </li>
                    );
                  })}
                </ul>
                <p className="mb-0 text-dark fw-medium fs-16">
                  {avgRating.toFixed(1)} Out of 5
                </p>
              </div>
              <p className="text-primary mt-2 fw-medium text-center">
                Based on {totalReviews.toLocaleString()} Review
                {totalReviews === 1 ? "" : "s"}
              </p>
              <div className="my-3">
                {[
                  { star: 5, count: Number(analytics?.fiveStar ?? 0) },
                  { star: 4, count: Number(analytics?.fourStar ?? 0) },
                  { star: 3, count: Number(analytics?.threeStar ?? 0) },
                  { star: 2, count: Number(analytics?.twoStar ?? 0) },
                  { star: 1, count: Number(analytics?.oneStar ?? 0) },
                ].map((item) => {
                  const pct =
                    totalReviews > 0
                      ? Math.min(
                          100,
                          Math.round((item.count / totalReviews) * 100),
                        )
                      : 0;
                  return (
                    <div
                      className="d-flex align-items-center gap-3 my-2"
                      key={item.star}
                    >
                      <h6 className="mb-0 flex-shrink-0">
                        {item.star}&nbsp;star :
                      </h6>
                      <div className="w-100">
                        <div
                          className="progress rounded"
                          role="progressbar"
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className="progress-bar bg-warning"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                      <span
                        className="text-muted small flex-shrink-0"
                        style={{ minWidth: 48, textAlign: "right" }}
                      >
                        {item.count}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="text-center mt-2">
                <span className="badge bg-light text-dark">
                  Total Likes: {totalLikes.toLocaleString()}
                </span>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col md={7} lg={8}>
          <Card style={{ minHeight: 480 }}>
            <CardBody style={{ minHeight: 420 }}>
              {/* Header: Title + Status */}
              <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-primary fs-4 d-inline-flex align-items-center">
                    <IconifyIcon icon="solar:buildings-2-bold-duotone" />
                  </span>
                  <span
                    className="text-dark fw-semibold"
                    style={{ fontSize: "1.25rem" }}
                  >
                    {location?.title ?? "—"}
                  </span>
                </div>
                {getStatusBadge(location?.status)}
              </div>

              {/* Address */}
              <div className="d-flex align-items-center gap-2 text-muted">
                <span className="text-primary d-inline-flex align-items-center">
                  <IconifyIcon icon="bx:map" />
                </span>
                <span>
                  {[
                    location?.address,
                    location?.city,
                    location?.state,
                    location?.country,
                  ]
                    .filter(Boolean)
                    .join(", ") || "—"}
                </span>
              </div>

              {/* Pricing */}

              <div className="d-flex align-items-end gap-2 mt-3">
                <span className="text-dark fw-semibold fs-3">
                  {location?.rate ? formatCurrency(location?.rate) : "—"}
                </span>
                <span className="text-muted fs-14">
                  / {location?.rateUnit ? location.rateUnit : "-"}
                </span>
              </div>

              {/* Description */}
              <div className="mt-3">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span className="text-primary">
                    <IconifyIcon icon="bx:info-circle" />
                  </span>
                  <h6 className="mb-0 text-dark fw-medium">Description</h6>
                </div>
                <p className="text-muted mb-0">
                  {stripHtml(location?.description) || "No description"}
                </p>
              </div>

              {/* Features */}
              {location?.features && (
                <div className="mt-3">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:checklist-minimalistic-bold-duotone" />
                    </span>
                    <h6 className="mb-0 text-dark fw-medium">Features</h6>
                  </div>
                  <p className="text-muted mb-0">{stripHtml(location.features)}</p>
                </div>
              )}

              {/* Specifications */}
              {location?.specifications && (
                <div className="mt-3">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:document-list-bold-duotone" />
                    </span>
                    <h6 className="mb-0 text-dark fw-medium">Specifications</h6>
                  </div>
                  <div
                    className="text-muted mb-0"
                    dangerouslySetInnerHTML={{
                      __html: location.specifications,
                    }}
                  />
                </div>
              )}

              {/* Video Clip */}
              {location?.videoClip && (
                <div className="mt-3 card border-primary-subtle bg-primary-subtle bg-opacity-10 p-2">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:video-library-bold-duotone" />
                    </span>
                    <h6 className="mb-0 text-dark fw-medium">Video Clip</h6>
                  </div>
                  <div className="ratio ratio-16x9">
                    <video
                      src={formatUrl(location.videoClip)}
                      controls
                      className="rounded"
                      poster={
                        location.thumbnail
                          ? formatUrl(location.thumbnail)
                          : undefined
                      }
                    />
                  </div>
                </div>
              )}

              {/* Meta grid */}
              <Row className="mt-3 g-3">
                <Col md={6}>
                  <div className="d-flex align-items-center gap-2 text-muted mb-2">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:tag-bold-duotone" />
                    </span>
                    <span>
                      <span className="text-dark fw-medium">Type:</span>{" "}
                      {location?.type || "—"}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-2 text-muted mb-0">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:folder-open-bold-duotone" />
                    </span>
                    <span>
                      <span className="text-dark fw-medium">Category:</span>{" "}
                      {location?.category?.name || "—"}
                    </span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center gap-2 text-muted mb-2">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:widget-6-bold-duotone" />
                    </span>
                    <span>
                      <span className="text-dark fw-medium">Total Slots:</span>{" "}
                      {(location as any)?.totalAdSlots ?? "—"}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-2 text-muted mb-0">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:document-add-bold-duotone" />
                    </span>
                    <span>
                      <span className="text-dark fw-medium">Booked Slots:</span>{" "}
                      {location?.bookedSlots ?? 0}
                    </span>
                  </div>
                </Col>
              </Row>

              <Row className="mt-3 g-3">
                <Col md={6}>
                  <div className="d-flex align-items-center gap-2 text-muted mb-2">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:star-bold-duotone" />
                    </span>
                    <span>
                      <span className="text-dark fw-medium">Class:</span>{" "}
                      {location?.class || "—"}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-2 text-muted mb-0">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:users-group-rounded-bold-duotone" />
                    </span>
                    <span>
                      <span className="text-dark fw-medium">
                        Estimated Reach:
                      </span>{" "}
                      {Array.isArray(location?.estimatedReach)
                        ? location.estimatedReach[0]?.toLocaleString()
                        : location?.estimatedReach?.toLocaleString() || "—"}
                    </span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="d-flex align-items-center gap-2 text-muted mb-2">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:calendar-bold-duotone" />
                    </span>
                    <span>
                      <span className="text-dark fw-medium">Created:</span>{" "}
                      {location?.createdAt
                        ? new Date(location.createdAt).toLocaleString()
                        : "—"}
                    </span>
                  </div>
                </Col>
              </Row>

              {location?.coverageAreas && location.coverageAreas.length > 0 && (
                <div className="mt-3">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="text-primary">
                      <IconifyIcon icon="solar:map-point-bold-duotone" />
                    </span>
                    <h6 className="mb-0 text-dark fw-medium">Coverage Areas</h6>
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {location.coverageAreas.map((area, idx) => (
                      <span
                        key={idx}
                        className="badge bg-primary-subtle text-primary px-2 py-1"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardBody>
          </Card>

          {location?.owner && (
            <Card className="mt-3" style={{ minHeight: 360 }}>
              <CardBody>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-3">
                    <span className="avatar-sm rounded-circle bg-primary-subtle d-inline-flex align-items-center justify-content-center">
                      <IconifyIcon
                        icon="solar:user-rounded-bold-duotone"
                        className="text-primary"
                      />
                    </span>
                    <div>
                      <div className="d-flex align-items-center gap-2">
                        <h5 className="text-dark fw-semibold mb-0">
                          {location.owner.name || "—"}
                        </h5>
                        {location.owner.role && (
                          <span className="badge bg-light text-dark">
                            {location.owner.role}
                          </span>
                        )}
                      </div>
                      <div className="text-muted small">Owner</div>
                    </div>
                  </div>
                  {location.owner.status &&
                    getStatusBadge(location.owner.status)}
                </div>

                <Row className="g-3">
                  <Col md={6}>
                    <div className="d-flex align-items-start gap-2">
                      <span className="text-primary mt-1">
                        <IconifyIcon icon="bx:envelope" />
                      </span>
                      <div>
                        <div className="text-dark fw-medium">Email</div>
                        <div className="text-muted">
                          {location.owner.emailAddress || "—"}
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex align-items-start gap-2">
                      <span className="text-primary mt-1">
                        <IconifyIcon icon="bx:phone" />
                      </span>
                      <div>
                        <div className="text-dark fw-medium">Phone</div>
                        <div className="text-muted">
                          {location.owner.phoneNumber || "—"}
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex align-items-start gap-2">
                      <span className="text-primary mt-1">
                        <IconifyIcon icon="bx:home" />
                      </span>
                      <div>
                        <div className="text-dark fw-medium">Address</div>
                        <div className="text-muted">
                          {location.owner.address || "—"}
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex align-items-start gap-2">
                      <span className="text-primary mt-1">
                        <IconifyIcon icon="bx:map" />
                      </span>
                      <div>
                        <div className="text-dark fw-medium">Location</div>
                        <div className="text-muted">
                          {[
                            location.owner.address,
                            location.owner.city,
                            location.owner.state,
                            location.owner.country,
                          ]
                            .filter(Boolean)
                            .join(", ") || "—"}
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>

                <div className="d-flex flex-wrap gap-2 mt-3">
                  <a
                    href={
                      location.owner.emailAddress
                        ? `mailto:${location.owner.emailAddress}`
                        : "#"
                    }
                    className="btn btn-outline-primary d-flex align-items-center gap-1"
                  >
                    <IconifyIcon icon="solar:letter-bold-duotone" /> Email
                  </a>
                  <a
                    href={
                      location.owner.phoneNumber
                        ? `tel:${location.owner.phoneNumber}`
                        : "#"
                    }
                    className="btn btn-outline-dark border-secondary-subtle d-flex align-items-center gap-1"
                  >
                    <IconifyIcon icon="solar:phone-calling-rounded-bold-duotone" />{" "}
                    Call
                  </a>
                </div>
              </CardBody>
            </Card>
          )}
        </Col>
      </Row>
      <Row className="mt-3">
        <Col md={12}>
          <Review colMd={12} colLg={12} targetType={"LOCATION"} targetId={id} />
        </Col>
      </Row>
    </>
  );
};

export default LocationDetails;
