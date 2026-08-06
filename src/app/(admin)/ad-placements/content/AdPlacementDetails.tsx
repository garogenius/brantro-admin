"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Row, Table, Badge } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useAdPlacements from "@/hooks/useAdPlacements";
import useCampaignProofs from "@/hooks/useCampaignProofs";
import { useAuthStore } from "@/store/auth.store";
import type { AdPlacementModel } from "@/types/ad-placement.model";
import type { CampaignProofModel } from "@/types/campaign-proof.model";
import ConfirmModal from "@/components/ConfirmModal";
import AdPlacementDetailsShimmer from "./components/AdPlacementDetailsShimmer";
import { currency } from "@/context/constants";
import UploadProofForPlacementModal from "./components/UploadProofForPlacementModal";
import ProofPreviewModal from "../../ad-proofs/content/components/ProofPreviewModal";
import AdSlotDetailsModal from '../../ad-slots/content/components/AdSlotDetailsModal';
import RejectPlacementModal from "./components/RejectPlacementModal";
import EmptyState from "@/components/EmptyState";
import { toast } from "react-toastify";
import { formatCurrency, formatUrl, isImageUrl } from "@/types/utils";

const AdPlacementDetails = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuthStore();
  const { getAdPlacementById, acceptPlacement, rejectPlacement, completePlacement, adPlacement, loading, fetching } = useAdPlacements();
  const { getProofsByBooking, updateProofStatus, proofs, fetching: proofsLoading } = useCampaignProofs();

  const [placement, setPlacement] = useState<AdPlacementModel | null>(null);
  const [showUploadProof, setShowUploadProof] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedProof, setSelectedProof] = useState<CampaignProofModel | null>(null);
  const [showAdSlotModal, setShowAdSlotModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{ action: string; id: number } | null>(null);

  useEffect(() => {
    const run = async () => {
      if (!params?.id) return;
      const idNum = Number(params.id);
      await getAdPlacementById(idNum);
      // Fetch proofs for this placement
      await getProofsByBooking(idNum);
    };
    run();
  }, [params?.id, getAdPlacementById, getProofsByBooking]);

  // Update local placement state when adPlacement from hook changes
  useEffect(() => {
    if (adPlacement) {
      setPlacement(adPlacement);
    }
  }, [adPlacement]);

  const statusVariant = useMemo(() => {
    if (placement?.status === "ACTIVE") return "success";
    if (placement?.status === "PENDING") return "warning";
    if (placement?.status === "COMPLETED") return "info";
    if (placement?.status === "REJECTED") return "danger";
    return "secondary";
  }, [placement?.status]);

  const handleAction = (action: string, id: number) => {
    if (action === 'REJECT') {
      setShowRejectModal(true);
    } else {
      setConfirmAction({ action, id });
    }
  };

  const executeAction = async () => {
    if (!confirmAction || !placement) return;
    const { action, id } = confirmAction;

    try {
      if (action === 'ACCEPT') {
        await acceptPlacement(id);
      } else if (action === 'COMPLETE') {
        await completePlacement(id);
      }

      // Refresh placement data
      await getAdPlacementById(id);
    } catch (error) {
      console.error('Action failed:', error);
    } finally {
      setConfirmAction(null);
    }
  };

  const handleRejectConfirm = async (reason: string) => {
    if (!placement) return;
    try {
      await rejectPlacement(placement.id, reason);
      await getAdPlacementById(placement.id);
    } catch (error) {
      console.error('Reject failed:', error);
    }
  };

  const handleProofAction = async (status: string, proofId: number) => {
    await updateProofStatus(proofId, status);
    // Refresh proofs
    if (placement) {
      await getProofsByBooking(placement.id);
    }
  };

  const handlePreview = (proof: CampaignProofModel) => {
    setSelectedProof(proof);
    setShowPreviewModal(true);
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'PENDING':
        return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
      case 'APPROVED':
        return <Badge bg="success">Approved</Badge>;
      case 'REJECTED':
        return <Badge bg="danger">Rejected</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  if (fetching && !placement) {
    return <AdPlacementDetailsShimmer />;
  }

  if (!placement) {
    return (
      <Card>
        <CardBody className="text-center py-5">
          <p className="mb-0">Ad Placement not found</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <>
      <Row>
        <Col xl={9} lg={8}>
          {/* Placement Info Card */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="bg-light-subtle">
              <CardTitle as="h4" className="mb-0 d-flex align-items-center gap-2">
                <IconifyIcon icon="solar:document-text-bold-duotone" className="text-primary fs-20" />
                Placement Info
              </CardTitle>
            </CardHeader>
            <CardBody>
              <div className="row g-4">
                {/* Scheduled Date */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3 p-3 bg-light-subtle rounded">
                    <div className="avatar-sm bg-primary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                      <IconifyIcon icon="solar:calendar-bold-duotone" className="fs-18 text-primary" />
                    </div>
                    <div className="flex-grow-1">
                      <div className="text-muted small mb-1">Scheduled Date</div>
                      <div className="fw-semibold text-dark">
                        {placement.scheduledDate ? new Date(placement.scheduledDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : '-'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Start Date */}
                {placement.startDate && (
                  <div className="col-md-6">
                    <div className="d-flex align-items-start gap-3 p-3 bg-light-subtle rounded">
                      <div className="avatar-sm bg-info bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                        <IconifyIcon icon="solar:calendar-mark-bold-duotone" className="fs-18 text-info" />
                      </div>
                      <div className="flex-grow-1">
                        <div className="text-muted small mb-1">Start Date</div>
                        <div className="fw-semibold text-dark">
                          {new Date(placement.startDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* End Date */}
                {placement.endDate && (
                  <div className="col-md-6">
                    <div className="d-flex align-items-start gap-3 p-3 bg-light-subtle rounded">
                      <div className="avatar-sm bg-warning bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                        <IconifyIcon icon="solar:calendar-add-bold-duotone" className="fs-18 text-warning" />
                      </div>
                      <div className="flex-grow-1">
                        <div className="text-muted small mb-1">End Date</div>
                        <div className="fw-semibold text-dark">
                          {new Date(placement.endDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Amount */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3 p-3 bg-light-subtle rounded">
                    <div className="avatar-sm bg-success bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                      <IconifyIcon icon="solar:dollar-minimalistic-bold-duotone" className="fs-18 text-success" />
                    </div>
                    <div className="flex-grow-1">
                      <div className="text-muted small mb-1">Amount</div>
                      <div className="fw-bold text-primary" style={{ fontSize: '1.25rem' }}>
                        {formatCurrency(Number(placement.amount))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="col-md-6">
                  <div className="d-flex align-items-start gap-3 p-3 bg-light-subtle rounded">
                    <div className="avatar-sm bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                      <IconifyIcon icon="solar:check-circle-bold-duotone" className="fs-18 text-secondary" />
                    </div>
                    <div className="flex-grow-1">
                      <div className="text-muted small mb-1">Status</div>
                      <div>
                        <Badge
                          bg={
                            placement.status === 'ACCEPTED' ? 'success' :
                              placement.status === 'PENDING' || placement.status === 'REQUESTED' ? 'warning' :
                                placement.status === 'REJECTED' ? 'danger' :
                                  placement.status === 'COMPLETED' ? 'primary' : 'secondary'
                          }
                          className={placement.status === 'PENDING' || placement.status === 'REQUESTED' ? 'text-dark' : ''}
                        >
                          {placement.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {placement.description && (
                  <div className="col-12">
                    <div className="d-flex align-items-start gap-3 p-3 bg-light-subtle rounded">
                      <div className="avatar-sm bg-purple bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                        <IconifyIcon icon="solar:document-text-bold-duotone" className="fs-18 text-purple" />
                      </div>
                      <div className="flex-grow-1">
                        <div className="text-muted small mb-1">Description</div>
                        <div className="fw-medium text-dark">{placement.description}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Attachments */}
                {placement.attachments && (() => {
                  const attachmentItems = (() => {
                    const a: any = placement.attachments;
                    if (!a) return [] as any[];
                    if (Array.isArray(a)) return a;
                    if (typeof a === "string") {
                      try {
                        const parsed = JSON.parse(a);
                        return Array.isArray(parsed) ? parsed : [parsed];
                      } catch {
                        return [a];
                      }
                    }
                    if (typeof a === "object") return [a];
                    return [];
                  })();

                  const attachmentUrls = attachmentItems
                    .map((it) => {
                      if (!it) return null;
                      if (typeof it === "string") return it;
                      return (
                        it.url ||
                        it.fileUrl ||
                        it.attachmentUrl ||
                        it.path ||
                        it.preview ||
                        it.src ||
                        it.name ||
                        null
                      );
                    })
                    .filter(Boolean) as string[];

                  return attachmentUrls.length > 0 ? (
                    <div className="col-12">
                      <div className="d-flex align-items-start gap-3 p-3 bg-light-subtle rounded">
                        <div className="avatar-sm bg-danger bg-opacity-10 d-flex align-items-center justify-content-center rounded flex-shrink-0">
                          <IconifyIcon icon="solar:paperclip-bold-duotone" className="fs-18 text-danger" />
                        </div>
                        <div className="flex-grow-1">
                          <div className="text-muted small mb-2">Attachments ({attachmentUrls.length})</div>
                          <div className="d-flex flex-wrap gap-2">
                            {attachmentUrls.slice(0, 6).map((url) => {
                              const src = formatUrl(url);
                              return (
                                <a
                                  key={url}
                                  href={src}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="d-inline-block"
                                  title="Open attachment"
                                >
                                  {isImageUrl(src) ? (
                                    <Image
                                      src={src}
                                      alt="Attachment"
                                      width={100}
                                      height={70}
                                      className="img-thumbnail rounded"
                                      style={{ objectFit: "cover" }}
                                    />
                                  ) : (
                                    <div
                                      className="img-thumbnail d-flex align-items-center justify-content-center text-muted rounded"
                                      style={{ width: 100, height: 70 }}
                                    >
                                      <IconifyIcon icon="bx:file" className="fs-20" />
                                    </div>
                                  )}
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>
            </CardBody>
          </Card>

          {/* Campaign Proofs Section */}
          <Card className="mt-3">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">Campaign Proofs</CardTitle>
              <Button
                size="sm"
                onClick={() => setShowUploadProof(true)}
                style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
              >
                <IconifyIcon icon="bx:upload" /> Upload Proof
              </Button>
            </CardHeader>
            <CardBody>
              {proofsLoading && (
                <div className="text-center py-3">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}

              {!proofsLoading && proofs.length === 0 && (
                <EmptyState title="No Proofs" message="No proofs have been uploaded for this placement yet." />
              )}

              {!proofsLoading && proofs.length > 0 && (
                <Table responsive className="mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th>ID</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {proofs.map((proof) => (
                      <tr key={proof.id}>
                        <td>{proof.id}</td>
                        <td>{proof.proofType}</td>
                        <td>{getStatusBadge(proof.status)}</td>
                        <td>{proof.createdAt ? new Date(proof.createdAt).toLocaleDateString() : '-'}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <Button
                              size="sm"
                              variant="outline-primary"
                              onClick={() => handlePreview(proof)}
                            >
                              <IconifyIcon icon="bx:show" /> Preview
                            </Button>
                            {proof.status === 'PENDING' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline-success"
                                  onClick={() => handleProofAction('APPROVED', proof.id)}
                                >
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() => handleProofAction('REJECTED', proof.id)}
                                >
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </CardBody>
          </Card>
        </Col>

        <Col xl={3} lg={4}>
          {/* Advertiser Information */}
          {placement.advertiser && (
            <Card>
              <CardHeader>
                <CardTitle as="h4">Advertiser Information</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="position-relative">
                    {placement.advertiser.avatarUrl ? (
                      <Image
                        src={placement.advertiser.avatarUrl}
                        alt={placement.advertiser.name}
                        width={48}
                        height={48}
                        className="rounded-circle"
                      />
                    ) : (
                      <div className="avatar-md bg-light d-flex align-items-center justify-content-center rounded-circle">
                        <IconifyIcon icon="solar:user-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                    )}
                    {placement.advertiser.isVerified && (
                      <div className="position-absolute bottom-0 end-0">
                        <IconifyIcon icon="bxs:badge-check" className="text-success fs-16" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h6 className="mb-1">{placement.advertiser.name}</h6>
                    <span className={`badge bg-${placement.advertiser.status === 'ACTIVE' ? 'success' : 'secondary'}-subtle text-${placement.advertiser.status === 'ACTIVE' ? 'success' : 'secondary'}`}>
                      {placement.advertiser.status}
                    </span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:letter-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">{placement.advertiser.emailAddress}</p>
                </div>

                {placement.advertiser.phoneNumber && (
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:outgoing-call-rounded-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <p className="mb-0 fs-14">{placement.advertiser.phoneNumber}</p>
                  </div>
                )}

                {(placement.advertiser.country || placement.advertiser.state || placement.advertiser.city) && (
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                      <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-20 text-secondary" />
                    </div>
                    <p className="mb-0 fs-14">
                      {[placement.advertiser.country, placement.advertiser.state, placement.advertiser.city]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                  </div>
                )}

                <div className="d-flex align-items-center gap-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="bxs:badge-check" className={`fs-20 ${placement.advertiser.isVerified ? 'text-success' : 'text-muted'}`} />
                  </div>
                  <p className="mb-0 fs-14">Verified: {placement.advertiser.isVerified ? 'Yes' : 'No'}</p>
                </div>
              </CardBody>
              <CardFooter>
                <Link href={`/user/details?id=${placement.advertiser.id}`} className="btn btn-outline-primary btn-sm w-100">
                  View Profile
                </Link>
              </CardFooter>
            </Card>
          )}

          {/* Ad Slot Information */}
          {placement.adSlot && (
            <Card className="mt-3">
              <CardHeader>
                <CardTitle as="h4">Ad Slot Information</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:monitor-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Platforms: {placement.adSlot.platforms?.join(', ')}</p>
                </div>

                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:document-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Content Types: {placement.adSlot.contentTypes?.join(', ')}</p>
                </div>

                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:dollar-minimalistic-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Price: {currency}{Number(placement.adSlot.price).toLocaleString()}</p>
                </div>

                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:clock-circle-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Duration: {placement.adSlot.duration}</p>
                </div>

                <div className="d-flex align-items-center gap-2 mb-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Audience: {placement.adSlot.audienceSize}</p>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                    <IconifyIcon icon="solar:map-point-bold-duotone" className="fs-20 text-secondary" />
                  </div>
                  <p className="mb-0 fs-14">Coverage: {placement.adSlot.coverageArea || 'N/A'}</p>
                </div>

                {placement.adSlot.location && (
                  <>
                    <hr className="my-3" />
                    <h6 className="mb-2">Location Information</h6>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:signpost-2-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <p className="mb-0 fs-14 fw-semibold">{placement.adSlot.location.title}</p>
                    </div>
                    
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:point-on-map-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <p className="mb-0 fs-14">
                        {[placement.adSlot.location.address, placement.adSlot.location.city, placement.adSlot.location.state, placement.adSlot.location.country].filter(Boolean).join(', ')}
                      </p>
                    </div>

                    <div className="d-flex align-items-center gap-2 mb-2">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                        <IconifyIcon icon="solar:tag-bold-duotone" className="fs-20 text-secondary" />
                      </div>
                      <p className="mb-0 fs-14">Type: {placement.adSlot.location.type} {placement.adSlot.location.class ? `(${placement.adSlot.location.class})` : ''}</p>
                    </div>

                    {placement.adSlot.location.estimatedReach && (
                      <div className="d-flex align-items-center gap-2">
                        <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                          <IconifyIcon icon="solar:users-group-rounded-bold-duotone" className="fs-20 text-secondary" />
                        </div>
                        <p className="mb-0 fs-14">Est. Reach: {Number(placement.adSlot.location.estimatedReach).toLocaleString()}</p>
                      </div>
                    )}
                  </>
                )}
              </CardBody>
              <CardFooter>
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm w-100"
                  onClick={() => setShowAdSlotModal(true)}
                >
                  View Ad Slot
                </button>
              </CardFooter>
            </Card>
          )}

          {/* Update History */}
          {placement.updateHistory && Array.isArray(placement.updateHistory) && placement.updateHistory.length > 0 && (
            <Card className="mt-3">
              <CardHeader>
                <CardTitle as="h4">Update History</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="d-flex flex-column gap-3">
                  {placement.updateHistory.map((history: any, index: number) => (
                    <div key={index} className="d-flex align-items-start gap-2 border-bottom pb-2 last-border-none">
                      <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded mt-1">
                        <IconifyIcon icon="solar:history-bold-duotone" className="fs-18 text-primary" />
                      </div>
                      <div>
                        <div className="fw-medium fs-14">{history.action?.replace(/_/g, ' ') || 'UPDATED'}</div>
                        <div className="text-muted small">
                          {history.date ? new Date(history.date).toLocaleString() : 'N/A'}
                        </div>
                        {history.campaignId && (
                          <div className="text-muted small">Campaign ID: {history.campaignId}</div>
                        )}
                        {history.by && (
                          <div className="text-muted small">By User ID: {history.by}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}

          {/* Placement Actions */}
          <Card className="mt-3">
            <CardHeader>
              <CardTitle as="h4">Placement Details</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:calendar-add-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14">Created: {placement.createdAt ? new Date(placement.createdAt).toLocaleDateString() : "-"}</p>
              </div>

              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:refresh-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14">Updated: {placement.updatedAt ? new Date(placement.updatedAt).toLocaleDateString() : "-"}</p>
              </div>

              <div className="d-flex align-items-center gap-2">
                <div className="avatar-sm bg-light d-flex align-items-center justify-content-center rounded">
                  <IconifyIcon icon="solar:dollar-minimalistic-bold-duotone" className="fs-20 text-secondary" />
                </div>
                <p className="mb-0 fs-14">Amount: {currency}{Number(placement.amount).toLocaleString()}</p>
              </div>
            </CardBody>
            <CardFooter className="d-grid gap-2">
              {placement.status === 'PENDING' && (
                <>
                  <Button variant="success" onClick={() => handleAction('ACCEPT', placement.id)}>
                    Accept Placement
                  </Button>
                  <Button variant="danger" onClick={() => handleAction('REJECT', placement.id)}>
                    Reject Placement
                  </Button>
                </>
              )}
              {placement.status === 'ACTIVE' && user?.role === 'ADVERTISER' && (
                <Button variant="info" onClick={() => handleAction('COMPLETE', placement.id)}>
                  Mark as Complete
                </Button>
              )}
            </CardFooter>
          </Card>
        </Col>
      </Row>

      {/* Modals */}
      <UploadProofForPlacementModal
        show={showUploadProof}
        placementId={placement.id}
        onHide={() => setShowUploadProof(false)}
        onSuccess={async () => {
          // Refresh proofs after upload
          await getProofsByBooking(placement.id);
        }}
      />

      <RejectPlacementModal
        show={showRejectModal}
        placementId={placement.id}
        onHide={() => setShowRejectModal(false)}
        onConfirm={handleRejectConfirm}
        loading={loading}
      />

      <ProofPreviewModal
        show={showPreviewModal}
        proof={selectedProof}
        onHide={() => setShowPreviewModal(false)}
        onApprove={(id) => handleProofAction('APPROVED', id)}
        onReject={(id) => handleProofAction('REJECTED', id)}
      />

      <ConfirmModal
        show={!!confirmAction}
        title={`${confirmAction?.action} Placement?`}
        message={`Are you sure you want to ${confirmAction?.action?.toLowerCase()} this placement?`}
        loading={loading}
        onConfirm={executeAction}
        onCancel={() => setConfirmAction(null)}
      />

      {/* Ad Slot Modal (open when user clicks "View Ad Slot") */}
      <AdSlotDetailsModal
        show={showAdSlotModal}
        slot={placement.adSlot || null}
        onHide={() => setShowAdSlotModal(false)}
      />
    </>
  );
};

export default AdPlacementDetails;