"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { currency } from "@/context/constants";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, CardBody, CardFooter, Col, Row, Spinner, Badge } from "react-bootstrap";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import { formatUrl } from "@/types/utils";
import useServices from "@/hooks/useServices";
import ServiceDetailsShimmer from "./components/ServiceDetailsShimmer";
import { UserAPI } from "@/lib/api/user.api";

const ServiceDetails = ({ id }: { id: number }) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const { getServiceById, deleteService, service, fetching, loading } = useServices();
  const [creator, setCreator] = useState<any | null>(null);

  useEffect(() => {
    getServiceById(id);
  }, [id, getServiceById]);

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
                <Image
                  src={service.thumbnail ? `${formatUrl(service.thumbnail)}` : `https://picsum.photos/seed/service-${service.id}/400/300`}
                  alt={service.title}
                  className="img-fluid bg-light rounded"
                  width={400}
                  height={300}
                />

                <div className="mt-3 d-flex gap-2 flex-wrap align-items-center">
                  <Badge bg="info">{service.type}</Badge>
                  {(service as any)?.status && (
                    <Badge bg={(service as any).status === "ACTIVE" ? "success" : "secondary"}>
                      {(service as any).status}
                    </Badge>
                  )}
                </div>

                <div className="mt-2">
                  {service.tags &&
                    service.tags.split(",").map((t: string, idx: number) => (
                      <Badge key={idx} bg="light" text="dark" className="me-1">
                        #{t.trim()}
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
                    <Link href={`/services/update/${id}`} className="btn btn-primary d-flex align-items-center justify-content-center gap-2 w-100">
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
                  <small className="text-muted ms-2">/ {service.durationDays} days</small>
                </h4>

                {/* Description */}
                <h4 className="text-dark fw-medium mt-3">Description</h4>
                <div className="text-muted" dangerouslySetInnerHTML={{ __html: service.description || "" }} />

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
