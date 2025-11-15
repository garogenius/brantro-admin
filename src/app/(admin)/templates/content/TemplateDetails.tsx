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
import useTemplates from "@/hooks/useTemplates";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import { formatUrl } from "@/types/utils";

const TemplateDetails = ({ id }: { id: number }) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const { getTemplateById, deleteTemplate, template, fetching, loading } =
    useTemplates();

  useEffect(() => {
    getTemplateById(id);
  }, [id]);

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
                    template.tags.split(",").map((t: string, idx: number) => (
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
                      className="btn btn-primary d-flex align-items-center justify-content-center gap-2 w-100"
                    >
                      <IconifyIcon icon="bx:edit" className="fs-18" /> Edit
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
          </Col>

          {/* ================= RIGHT SIDE: TEMPLATE DETAILS ================= */}
          <Col lg={8}>
            <Card>
              <CardBody>
                {/* TITLE */}
                <h3 className="fw-bold text-dark">{template.title}</h3>

                {/* RATINGS */}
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
                        const full = index + 1 <= template.ratingAverage;
                        const half = !full && index < template.ratingAverage;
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
                    {/* Rating Number */}
                    <p className="mb-0 fw-medium fs-18 text-dark">
                      {template.ratingAverage?.toFixed(1) ?? "0.0"}{" "}
                      <span className="text-muted fs-13">
                        ({template.ratingCount ?? 0} reviews)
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

                {/* UPDATE HISTORY */}
                {template.updateHistory?.length > 0 && (
                  <div className="mt-4">
                    <h5 className="fw-medium">Update History</h5>
                    <ul className="list-unstyled text-muted">
                      {template.updateHistory.map((u: any, idx: number) => (
                        <li key={idx}>
                          • Updated by <b>{u.actionByUser}</b> on{" "}
                          {new Date(u.actionDate).toLocaleString()}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardBody>
            </Card>
          </Col>
        </Row>
        <Step />
        <Row>
          <TemplateSpec template={template} />
          <Review />
        </Row>
      </div>
    </>
  );
};

export default TemplateDetails;
