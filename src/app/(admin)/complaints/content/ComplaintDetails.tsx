"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge, Card, CardBody, CardFooter, Col, Dropdown, DropdownMenu, DropdownToggle, Row } from "react-bootstrap";
import ComplaintPhotoModal from "./components/ComplaintPhotoModal";
import ComplaintStatusModal from "./components/ComplaintStatusModal";
import ConfirmModal from "@/components/ConfirmModal";
import EmptyState from "@/components/EmptyState";
import useComplaints from "@/hooks/useComplaints";
import ComplaintDetailsShimmer from "./components/ComplaintDetailsShimmer";

const ComplaintDetails = ({ id }: { id: number }) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const [showPhoto, setShowPhoto] = useState<boolean>(false);
  const [showStatus, setShowStatus] = useState<boolean>(false);
  const { getComplaintById, deleteComplaint, changeStatus, complaint, fetching, loading } = useComplaints();

  useEffect(() => {
    getComplaintById(id);
  }, [id, getComplaintById]);

  if (fetching) {
    return <ComplaintDetailsShimmer />;
  }

  if (!complaint) return <EmptyState title="Complaint" message="Complaint not found" />;

  const handleStatusUpdate = async (status: string) => {
    await changeStatus(id, status);
    await getComplaintById(id);
  };

  return (
    <>
      <ComplaintPhotoModal show={showPhoto} src={photoSrc || undefined} onClose={() => setShowPhoto(false)} />
      <ComplaintStatusModal
        show={showStatus}
        onClose={() => setShowStatus(false)}
        loading={loading}
        onSubmit={async ({ status, statusReason }) => {
          await changeStatus(id, status, statusReason)
          setShowStatus(false)
          await getComplaintById(id)
        }}
      />
      <ConfirmModal
        show={showConfirm}
        title="Delete Complaint?"
        message="Are you sure you want to delete this complaint? This action cannot be undone."
        onConfirm={() => {
          deleteComplaint(id);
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
                <div className="bg-light rounded d-flex align-items-center justify-content-center" style={{ height: 220 }}>
                  <IconifyIcon icon="solar:chat-square-like-bold-duotone" className="fs-1 text-secondary" />
                </div>

                <div className="mt-3 d-flex gap-2 flex-wrap align-items-center">
                  <Badge bg="secondary">{complaint.department}</Badge>
                  {complaint.status && (
                    <Badge bg={complaint.status === "RESOLVED" ? "success" : complaint.status === "INPROGRESS" ? "info" : complaint.status === "DECLINED" ? "danger" : "warning"}>{complaint.status}</Badge>
                  )}
                  {complaint.code && (
                    <Badge bg="light" text="dark">#{complaint.code}</Badge>
                  )}
                </div>
              </CardBody>

              <CardFooter className="border-top">
                <Row className="g-2">
                  <Col xs={12} md={6}>
                    <button onClick={() => setShowConfirm(true)} className="btn btn-light w-100 d-flex align-items-center justify-content-center gap-2">
                      <IconifyIcon icon="bx:trash" className="fs-18" />
                      Delete
                    </button>
                  </Col>
                  <Col xs={12} md={6}>
                    <button
                      type="button"
                      className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2"
                      onClick={() => setShowStatus(true)}
                    >
                      <IconifyIcon icon="solar:settings-bold-duotone" />
                      <span>Change Status</span>
                    </button>
                  </Col>
                </Row>
              </CardFooter>
            </Card>

            {/* META SUMMARY */}
            <Card className="mt-3">
              <CardBody>
                <h5 className="fw-medium mb-3">Summary</h5>
                <ul className="list-unstyled text-muted mb-0 small">
                  {typeof (complaint as any).priority !== 'undefined' && (complaint as any).priority !== null && (
                    <li>• Priority: {(complaint as any).priority}</li>
                  )}
                  {complaint.resolutionNote && (
                    <li className="mt-1">• Resolution Note: {complaint.resolutionNote}</li>
                  )}
                  {complaint.closedAt && (
                    <li className="mt-1">• Closed At: {new Date(complaint.closedAt as any).toLocaleString()}</li>
                  )}
                  {complaint.createdAt && (
                    <li className="mt-1">• Created At: {new Date(complaint.createdAt).toLocaleString()}</li>
                  )}
                  {complaint.updatedAt && (
                    <li className="mt-1">• Updated At: {new Date(complaint.updatedAt).toLocaleString()}</li>
                  )}
                </ul>
              </CardBody>
            </Card>

            {/* CREATED BY */}
            { (complaint as any)?.createdBy && (
              <Card className="mt-3">
                <CardBody>
                  <h5 className="fw-medium mb-2">Created By</h5>
                  <div className="text-muted small">
                    <div>Name: {(complaint as any).createdBy?.name}</div>
                    <div>Email: {(complaint as any).createdBy?.emailAddress}</div>
                    <div>Role: {(complaint as any).createdBy?.role}</div>
                  </div>
                </CardBody>
              </Card>
            )}

          </Col>

          <Col lg={8}>
            <Card>
              <CardBody>
                <h3 className="fw-bold text-dark">{complaint.title}</h3>

                <div className="text-muted mt-2">
                  <span className="me-3">Department: {complaint.department}</span>
                  {complaint.createdAt && (
                    <span>Created: {new Date(complaint.createdAt).toLocaleDateString()}</span>
                  )}
                </div>

                <h4 className="text-dark fw-medium mt-3">Description</h4>
                <div className="text-muted" dangerouslySetInnerHTML={{ __html: (complaint.description as any) || "" }} />

                {Array.isArray(complaint.photos) && complaint.photos.length > 0 && (
                  <div className="mt-4">
                    <h5 className="fw-medium">Photos</h5>
                    <div className="row g-2">
                      {complaint.photos.map((url, idx) => (
                        <div key={idx} className="col-6 col-md-4 col-lg-3">
                          <button
                            type="button"
                            className="d-block border rounded overflow-hidden w-100 bg-white p-0"
                            onClick={() => { setPhotoSrc(url); setShowPhoto(true); }}
                            aria-label={`Open photo ${idx + 1}`}
                          >
                            <img
                              src={url}
                              alt={`Complaint photo ${idx + 1}`}
                              className="img-fluid w-100"
                              style={{ aspectRatio: '1 / 1', objectFit: 'cover' }}
                              onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = 'hidden'; }}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* UPDATE HISTORY */}
                {Array.isArray((complaint as any)?.updateHistory) && (complaint as any)?.updateHistory?.length > 0 && (
                  <div className="mt-4">
                    <h5 className="fw-medium">Update History</h5>
                    <ul className="list-unstyled small text-muted mb-0">
                      {(complaint as any).updateHistory.map((u: any, i: number) => (
                        <li key={i} className="mb-1">• {u.actionDate ? new Date(u.actionDate).toLocaleString() : ''} — {u.status} by {u.actionByUser}{u.statusReason ? `: ${u.statusReason}` : ''}</li>
                      ))}
                    </ul>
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

export default ComplaintDetails;
