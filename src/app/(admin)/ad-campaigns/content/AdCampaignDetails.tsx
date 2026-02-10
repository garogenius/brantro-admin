"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge, Table } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useAdCampaigns from "@/hooks/useAdCampaigns";
import type { AdCampaignModel, AdCampaignPlacement } from "@/types/ad-campaign.model";
import { formatCurrency, formatUrl } from "@/types/utils";
import { getStatusBadge } from "@/utils/other";
import Image from "next/image";
import { useAuthStore } from "@/store/auth.store";
import AdCampaignAdminCancelModal from "./components/AdCampaignAdminCancelModal";

const AdCampaignDetails = () => {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const { user } = useAuthStore();
    const isAdmin = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";
    const { getCampaignById, adCampaign, fetching, loading, pauseCampaign, resumeCampaign, cancelCampaign, adminCancelCampaign, approveCampaign } = useAdCampaigns();
    const [campaign, setCampaign] = useState<AdCampaignModel | null>(null);
    const [showCancelModal, setShowCancelModal] = useState(false);

    useEffect(() => {
        if (params?.id) {
            getCampaignById(Number(params.id));
        }
    }, [params?.id, getCampaignById]);

    useEffect(() => {
        if (adCampaign) {
            setCampaign(adCampaign);
        }
    }, [adCampaign]);


    if (fetching && !campaign) {
        return <div className="p-5 text-center"><div className="spinner-border text-primary" role="status"></div></div>;
    }

    if (!campaign) {
        return (
            <Card>
                <CardBody className="text-center py-5">
                    <p className="mb-0">Ad Campaign not found</p>
                    <Button variant="link" onClick={() => router.back()}>Go Back</Button>
                </CardBody>
            </Card>
        );
    }

    return (
        <Row>
            <Col xl={8} lg={7}>
                <Card className="border-0 shadow-sm mb-3">
                    <CardHeader className="bg-light-subtle">
                        <CardTitle as="h4" className="mb-0">Campaign Placements</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <div className="table-responsive">
                            <Table className="align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th>Ad Slot</th>
                                        <th>Details</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(campaign.placements || (campaign.items as unknown as AdCampaignPlacement[]))?.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <div className="fw-medium text-dark">{item.adSlot?.title || `Slot #${item.adSlotId}`}</div>
                                                <div className="text-muted small">ID: {item.adSlotId}</div>
                                            </td>
                                            <td>
                                                <div className="text-muted small">
                                                    {item.adSlot?.contentTypes?.join(', ') || 'N/A'}
                                                </div>
                                                <div className="text-muted small">
                                                    {item.adSlot?.platforms?.join(', ') || 'N/A'}
                                                </div>
                                            </td>
                                            <td>{formatCurrency(Number(item.amount))}</td>
                                            <td>{getStatusBadge(item.status)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </CardBody>
                </Card>

                {campaign.remark && (
                    <Card className="border-0 shadow-sm mb-3">
                        <CardHeader className="bg-light-subtle">
                            <CardTitle as="h4" className="mb-0">Campaign Remarks</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <p className="mb-0">{campaign.remark}</p>
                        </CardBody>
                    </Card>
                )}
            </Col>

            <Col xl={4} lg={5}>
                <Card className="border-0 shadow-sm mb-3">
                    <CardHeader className="bg-light-subtle">
                        <CardTitle as="h4" className="mb-0">Overview</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Status:</span>
                            <span>{getStatusBadge(campaign.status)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Budget:</span>
                            <span className="fw-bold text-dark fs-5">{formatCurrency(Number(campaign.amount))}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Campaign Ref:</span>
                            <span className="small">{campaign.reference}</span>
                        </div>
                        {campaign.remark && (
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Remark:</span>
                                <span className="small text-end" style={{ maxWidth: '200px' }}>{campaign.remark}</span>
                            </div>
                        )}
                        <hr className="my-3" />
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Created At:</span>
                            <span>{new Date(campaign.createdAt).toLocaleString()}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Payment Ref:</span>
                            <span className="small">{campaign.paymentRef}</span>
                        </div>

                        {campaign.chargeBreakdown && (
                            <>
                                <hr />
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted small">Subtotal:</span>
                                    <span className="small">{formatCurrency(campaign.chargeBreakdown.subtotal)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted small">VAT:</span>
                                    <span className="small">{formatCurrency(campaign.chargeBreakdown.vatAmount)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted small">Service Charge:</span>
                                    <span className="small">{formatCurrency(campaign.chargeBreakdown.serviceCharge)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted fw-bold">Total Payable:</span>
                                    <span className="fw-bold">{formatCurrency(campaign.chargeBreakdown.totalPayable)}</span>
                                </div>
                            </>
                        )}

                        <hr />
                        <div className="d-grid mt-3 gap-2">
                            {campaign.status === "ACTIVE" && (
                                <Button variant="warning" onClick={() => pauseCampaign(campaign.id)} disabled={loading}>
                                    Pause Campaign
                                </Button>
                            )}
                            {campaign.status === "PENDING" && isAdmin && (
                                <Button
                                    onClick={() => approveCampaign(campaign.id)}
                                    disabled={loading}
                                    style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                                >
                                    Approve Campaign
                                </Button>
                            )}
                            {campaign.status === "PAUSED" && (
                                <Button variant="success" onClick={() => resumeCampaign(campaign.id)} disabled={loading}>
                                    Resume Campaign
                                </Button>
                            )}
                            {campaign.status !== "CANCELLED" && (isAdmin || campaign.status === "PENDING") && (
                                <Button
                                    variant="danger"
                                    onClick={() => {
                                        if (isAdmin) {
                                            setShowCancelModal(true);
                                        } else {
                                            cancelCampaign(campaign.id);
                                        }
                                    }}
                                    disabled={loading}
                                >
                                    Cancel Campaign
                                </Button>
                            )}
                            <Button variant="outline-secondary" onClick={() => router.back()}>
                                Back to List
                            </Button>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-0 shadow-sm mb-3">
                    <CardHeader className="bg-light-subtle">
                        <CardTitle as="h4" className="mb-0">Advertiser Info</CardTitle>
                    </CardHeader>
                    <CardBody>
                        {campaign.advertiser ? (
                            <div className="d-flex flex-column gap-3">
                                <div className="d-flex align-items-center gap-3">
                                    {campaign.advertiser.avatarUrl ? (
                                        <Image
                                            src={formatUrl(campaign.advertiser.avatarUrl)}
                                            alt={campaign.advertiser.name}
                                            width={50}
                                            height={50}
                                            className="rounded-circle"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div className="avatar-md bg-light-subtle rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                                            <IconifyIcon icon="solar:user-bold-duotone" className="text-primary fs-24" />
                                        </div>
                                    )}
                                    <div>
                                        <div className="d-flex align-items-center gap-2">
                                            <h5 className="fw-bold text-dark mb-0">{campaign.advertiser.name}</h5>
                                            {getStatusBadge(campaign.advertiser.status)}
                                        </div>
                                        <div className="text-muted small">Advertiser</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center justify-content-between p-2 bg-light rounded">
                                    <div className="d-flex align-items-center gap-1">
                                        <IconifyIcon icon="solar:star-bold" className="text-warning" />
                                        <span className="fw-bold">{campaign.advertiser.averageRating || 0}</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-1">
                                        <IconifyIcon icon="solar:heart-bold" className="text-danger" />
                                        <span className="fw-bold">{campaign.advertiser.totalLikes || 0} Likes</span>
                                    </div>
                                </div>

                                <div className="d-flex flex-column gap-2">
                                    <div className="d-flex align-items-center gap-2">
                                        <IconifyIcon icon="solar:letter-bold-duotone" className="text-muted" />
                                        <span className="text-dark small">{campaign.advertiser.emailAddress}</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-2">
                                        <IconifyIcon icon="solar:phone-bold-duotone" className="text-muted" />
                                        <span className="text-dark small">{campaign.advertiser.phoneNumber || 'N/A'}</span>
                                    </div>
                                    <div className="d-flex align-items-start gap-2">
                                        <IconifyIcon icon="solar:map-point-bold-duotone" className="text-muted mt-1" />
                                        <span className="text-dark small">
                                            {[campaign.advertiser.address, campaign.advertiser.city, campaign.advertiser.state, campaign.advertiser.country].filter(Boolean).join(', ') || 'N/A'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="d-flex align-items-center gap-2">
                                <div className="avatar-md bg-light-subtle rounded-circle d-flex align-items-center justify-content-center">
                                    <IconifyIcon icon="solar:user-bold-duotone" className="text-primary fs-24" />
                                </div>
                                <div>
                                    <div className="fw-bold text-dark">{campaign.user?.name || (campaign.advertiserId ? `Advertiser #${campaign.advertiserId}` : 'N/A')}</div>
                                    <div className="text-muted small">{campaign.user?.emailAddress}</div>
                                </div>
                            </div>
                        )}
                    </CardBody>
                </Card>
            </Col>
            <AdCampaignAdminCancelModal
                show={showCancelModal}
                onHide={() => setShowCancelModal(false)}
                loading={loading}
                onSubmit={async (values) => {
                    await adminCancelCampaign(campaign.id, values.reason, values.refund, () => {
                        setShowCancelModal(false);
                        getCampaignById(campaign.id);
                    });
                }}
            />
        </Row>
    );
};

export default AdCampaignDetails;
