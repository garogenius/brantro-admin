"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge, Card, CardBody, CardFooter, Col, Row } from "react-bootstrap";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import { formatUrl } from "@/types/utils";
import useCreatives from "@/hooks/useCreatives";

const CreativeDetails = ({ id }: { id: number }) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const { getCreativeById, deleteCreative, creative, fetching, loading } = useCreatives();

  useEffect(() => {
    getCreativeById(id);
  }, [id, getCreativeById]);

  if (fetching) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!creative) return <EmptyState title="Creative" message="Creative not found" />;

  const fileUrl = creative.fileUrl ? formatUrl(creative.fileUrl) : "";
  const fileName = fileUrl ? (fileUrl.split('/').pop() || 'file') : '';

  return (
    <>
      <ConfirmModal
        show={showConfirm}
        title="Delete Creative?"
        message="Are you sure you want to delete this creative? This action cannot be undone."
        onConfirm={() => {
          deleteCreative(id);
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
                  src={creative.thumbnail ? `${formatUrl(creative.thumbnail)}` : `https://picsum.photos/seed/creative-${creative.id}/400/300`}
                  alt={creative.title}
                  className="img-fluid bg-light rounded"
                  width={400}
                  height={300}
                />

                <div className="mt-3 d-flex gap-2 flex-wrap align-items-center">
                  <Badge bg="info">{creative.type}</Badge>
                  <Badge bg="secondary">{creative.format}</Badge>
                  {creative.status && (
                    <Badge bg={creative.status === "ACTIVE" ? "success" : "secondary"}>{creative.status}</Badge>
                  )}
                </div>
              </CardBody>

              <CardFooter className="border-top">
                <Row className="g-2">
                  <Col lg={5}>
                    <Link 
                      href={`/creatives/update/${id}`} 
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
          </Col>

          <Col lg={8}>
            <Card>
              <CardBody>
                <h3 className="fw-bold text-dark">{creative.title}</h3>

                <div className="text-muted mt-2">
                  {typeof creative.durationInSeconds !== 'undefined' && (
                    <span className="me-3">Duration: {creative.durationInSeconds}s</span>
                  )}
                  {typeof creative.fileSizeMB !== 'undefined' && creative.fileSizeMB !== null && (
                    <span>Size: {creative.fileSizeMB}MB</span>
                  )}
                </div>

                <h4 className="text-dark fw-medium mt-3">Description</h4>
                <div className="text-muted" dangerouslySetInnerHTML={{ __html: creative.description || "" }} />

                {creative.fileUrl && (
                  <div className="mt-4">
                    <h5 className="fw-medium mb-2">Creative File</h5>
                    <div className="d-flex align-items-center justify-content-between p-3 border rounded bg-light-subtle">
                      <div className="d-flex align-items-center gap-3 flex-grow-1 overflow-hidden">
                        <span className="avatar-sm rounded bg-secondary-subtle d-inline-flex align-items-center justify-content-center text-secondary">
                          <IconifyIcon icon="solar:file-bold-duotone" className="fs-20" />
                        </span>
                        <div className="text-truncate">
                          <div className="fw-medium text-dark text-truncate" title={fileName}>{fileName}</div>
                          <Link href={fileUrl} target="_blank" className="small text-muted text-truncate d-block" title={fileUrl}>
                            {fileUrl}
                          </Link>
                        </div>
                      </div>
                      <div className="d-flex gap-2 ms-3">
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1"
                          onClick={() => navigator.clipboard.writeText(fileUrl)}
                        >
                          <IconifyIcon icon="bx:copy" /> Copy
                        </button>
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          download
                          className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                        >
                          <IconifyIcon icon="bxs:download" /> Download
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default CreativeDetails;
