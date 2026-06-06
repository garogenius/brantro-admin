"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { currency } from "@/context/constants";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  CardFooter,
  Col,
  Row,
  Spinner,
  Badge,
} from "react-bootstrap";

import Step from "./components/Step";
import TemplateSpec from "./components/TemplateSpec";
import Review from "./components/Review";
import useReviews from "@/hooks/useReviews";
import useTemplates from "@/hooks/useTemplates";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import { formatUrl } from "@/types/utils";

const TemplateDetails = ({ id }: { id: number }) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const { getTemplateById, deleteTemplate, template, fetching, loading } =
    useTemplates();
  const { analytics, getAnalytics } = useReviews();
  const avgRating: number = Number(analytics?.averageRating ?? (template as any)?.averageRating ?? 0);
  const totalReviews: number = Number(analytics?.totalReviews ?? (template as any)?.ratingCount ?? 0);
  const totalLikes: number = Number((template as any)?.totalLikes ?? 0);

  useEffect(() => {
    getTemplateById(id);
  }, [id, getTemplateById]);

  useEffect(() => {
    getAnalytics({ targetType: "TEMPLATE", targetId: id });
  }, [id, getAnalytics]);

  // -------------------- LOADING --------------------
  if (fetching)
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner />
      </div>
    );

  // -------------------- NOT FOUND --------------------
  if (!template)
    return <EmptyState title="Template" message="Template not found" />;

  return (
    <>
      {/* DELETE CONFIRMATION MODAL */}
      <ConfirmModal
        show={showConfirm}
        title="Delete Template?"
        message="Are you sure you want to delete this template? This action cannot be undone."
        onConfirm={() => {
          deleteTemplate(id);
          setShowConfirm(false);
        }}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />

      <div className="container">
        <Row>
          <Col lg={4}>
            <Card>
              <CardBody className="text-start">
                <Image
                  src={`${formatUrl(template?.thumbnail)}`}
                  alt={template.title}
                  className="img-fluid bg-light rounded"
                  width={400}
                  height={300}
                />

                <div className="mt-3">
                  <Badge bg="info" className="me-2">
                    {template.type}
                  </Badge>

                  <Badge bg="secondary">
                    {template.category?.name ?? "Uncategorized"}
                  </Badge>
                </div>

                <div className="mt-2">
                  {template.tags &&
                    (Array.isArray(template.tags) ? template.tags : template.tags.split(",")).map((t: string, idx: number) => (
                      <Badge key={idx} bg="light" text="dark" className="me-1">
                        #{t.trim()}
                      </Badge>
                    ))}
                </div>
              </CardBody>

              <CardFooter className="border-top">
                <Row className="g-2">
                  {/* EDIT TEMPLATE */}
                  <Col lg={5}>
                    <Link
                      href={`/dashboard/templates/${id}/edit`}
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

                  {/* DELETE TEMPLATE */}
                  <Col lg={5}>
                    <button
                      onClick={() => setShowConfirm(true)}
                      className="btn btn-light d-flex align-items-center justify-content-center gap-2 w-100"
                    >
                      <IconifyIcon icon="bx:trash" className="fs-18" />
                      Delete
                    </button>
                  </Col>

                  {/* LIKE */}
                  <Col lg={2}>
                    <button
                      type="button"
                      className="btn btn-soft-danger btn-sm d-inline-flex align-items-center justify-content-center fs-20 rounded w-100"
                    >
                      <IconifyIcon
                        width={20}
                        height={20}
                        icon="solar:heart-broken"
                      />
                    </button>
                  </Col>
                </Row>
              </CardFooter>
            </Card>

            {/* Review Summary card (analytics) */}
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

          {/* ================= RIGHT SIDE: TEMPLATE DETAILS ================= */}
          <Col lg={8}>
            <Card>
              <CardBody>
                {/* TITLE */}
                <h3 className="fw-bold text-dark">{template.title}</h3>

                {/* RATINGS (UI unchanged, values integrated) */}
                <div className="d-flex gap-2 align-items-center mt-2">
                  <ul className="d-flex text-warning m-0 fs-20 list-unstyled">
                    {[1, 2, 3, 4].map((s) => (
                      <li key={s}>
                        <IconifyIcon icon="bxs:star" />
                      </li>
                    ))}
                    <li>
                      <IconifyIcon icon="bxs:star-half" />
                    </li>
                  </ul>
                  {/* RATING DISPLAY */}
                  <div className="d-flex gap-2 align-items-center mt-2">
                    {/* Stars */}
                    <ul className="d-flex text-warning m-0 fs-20 list-unstyled">
                      {Array.from({ length: 5 }).map((_, index) => {
                        const full = index + 1 <= Math.floor(avgRating);
                        const half = !full && index < avgRating;
                        return (
                          <li key={index}>
                            <IconifyIcon
                              icon={full ? 'bxs:star' : half ? 'bxs:star-half' : 'bx:star'}
                            />
                          </li>
                        );
                      })}
                    </ul>
                    {/* Rating Number */}
                    <p className="mb-0 fw-medium fs-18 text-dark">
                      {avgRating.toFixed(1)}{' '}
                      <span className="text-muted fs-13">
                        ({totalReviews} reviews)
                      </span>
                    </p>
                  </div>
                </div>

                {/* PRICE */}
                <h2 className="fw-medium my-3">
                  {currency}
                  {Number(template.price).toLocaleString()}
                  {Number(template.discount) > 0 && (
                    <>
                      <span className="fs-16 text-decoration-line-through ms-2">
                        {currency}
                        {(
                          Number(template.price) +
                          Number(template.price) *
                          (Number(template.discount) / 100)
                        ).toLocaleString()}
                      </span>
                      <small className="text-danger ms-2">
                        ({template.discount}% Off)
                      </small>
                    </>
                  )}
                </h2>

                {/* BACKEND DESCRIPTION */}
                <h4 className="text-dark fw-medium mt-3">Description</h4>
                <div
                  className="text-muted"
                  dangerouslySetInnerHTML={{ __html: template.description }}
                />

                {/* FEATURES (optional) */}
                {template.features && (
                  <div className="mt-3">
                    <h4 className="text-dark fw-medium">Features</h4>
                    <div
                      className="text-muted"
                      dangerouslySetInnerHTML={{ __html: template.features }}
                    />
                  </div>
                )}

                {/* SPECIFICATIONS (optional) */}
                {template.specifications && (
                  <div className="mt-3">
                    <h4 className="text-dark fw-medium">Specifications</h4>
                    <div
                      className="text-muted"
                      dangerouslySetInnerHTML={{ __html: template.specifications }}
                    />
                  </div>
                )}

                {/* VIDEO CLIP (optional) */}
                {template.videoClip && (
                  <div className="mt-3">
                    <h4 className="text-dark fw-medium">Video Clip</h4>
                    <div className="mb-2">
                      <Link
                        href={`${formatUrl(template.videoClip)}`}
                        target="_blank"
                        className="link-primary"
                      >
                        {formatUrl(template.videoClip)}
                      </Link>
                    </div>
                    <div className="ratio ratio-16x9 rounded overflow-hidden bg-dark">
                      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                      <video controls preload="metadata" src={`${formatUrl(template.videoClip)}#t=0.1`} />
                    </div>
                  </div>
                )}

                {/* DESIGN FILE PREVIEW / URL */}
                {template.designUrl && (
                  <div className="mt-3">
                    <p className="fw-medium">Design URL:</p>
                    <Link
                      href={template.designUrl}
                      target="_blank"
                      className="link-primary"
                    >
                      {template.designUrl}
                    </Link>
                  </div>
                )}

                {/* DOWNLOAD */}
                {template.fileUrl && (
                  <div className="mt-3">
                    <p className="fw-medium">
                      Design:{" "}
                      <Badge
                        bg={template.status === "ACTIVE" ? "success" : "danger"}
                      >
                        {template.status}
                      </Badge>
                    </p>
                    <Link
                      href={`${formatUrl(template.fileUrl)}`}
                      target="_blank"
                      className="btn btn-primary"
                    >
                      <IconifyIcon icon="bxs:download" className="me-2" />
                      Download Template
                    </Link>
                  </div>
                )}
                {/* UPDATE HISTORY removed as requested */}
              </CardBody>
            </Card>
            <TemplateSpec template={template} />
          </Col>
        </Row>
        <Step />
        <Row>
          <Review targetId={id} fullWidth={true} />
        </Row>
      </div>
    </>
  );
};

export default TemplateDetails;
