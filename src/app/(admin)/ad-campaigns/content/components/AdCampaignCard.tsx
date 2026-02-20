"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency, formatUrl } from "@/types/utils";
import { Card, CardBody, Badge, Dropdown } from "react-bootstrap";
import { AdCampaignModel } from "@/types/ad-campaign.model";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getStatusBadge } from "@/utils/other";
import Link from "next/link";
import toast from "react-hot-toast";

interface AdCampaignCardProps {
    campaign: AdCampaignModel;
    mode?: "admin" | "advertiser";
    onView?: (id: number) => void;
    onPause?: (id: number) => void;
    onResume?: (id: number) => void;
    onCancel?: (id: number) => void;
    onAdminCancel?: (id: number) => void;
    onApprove?: (id: number) => void;
}

const AdCampaignCard = ({
    campaign,
    mode = "advertiser",
    onView,
    onPause,
    onResume,
    onCancel,
    onAdminCancel,
    onApprove,
}: AdCampaignCardProps) => {
    const router = useRouter();
    const { id, reference, amount, status, user, items, createdAt, paymentRef, currency, method, remark } = campaign;

    // Get primary item for display
    const primaryItem = items && items.length > 0 ? items[0] : null;
    const primaryCreative = primaryItem?.creatives && primaryItem.creatives.length > 0 ? primaryItem.creatives[0] : null;


    const handleCardClick = (e: React.MouseEvent) => {
        // Don't navigate if clicking on buttons, links, or dropdowns
        if ((e.target as HTMLElement).closest("button, a, .dropdown")) return;
        if (onView) onView(id);
        else router.push(`/ad-campaigns/${id}`);
    };

    const handleCancelClick = () => {
        // Use admin cancel for admins, regular cancel for advertisers
        if (mode === "admin" && onAdminCancel) {
            onAdminCancel(id);
        } else if (onCancel) {
            onCancel(id);
        }
    };

    const isCancelled = status === "CANCELLED";
    const isPaused = status === "PAUSED";
    const isActive = status === "ACTIVE";
    const isPending = status === "PENDING";

    return (
        <Card
            className="position-relative h-100 w-100 d-flex flex-column cursor-pointer"
            onClick={handleCardClick}
            style={{ cursor: "pointer" }}
        >
            <div className="position-relative bg-light rounded-top overflow-hidden" style={{ height: 120 }}>
                {primaryCreative ? (
                    <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
                        <IconifyIcon icon="solar:videocamera-record-bold-duotone" className="fs-1" />
                    </div>
                ) : (
                    <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
                        <IconifyIcon icon="solar:clapperboard-edit-bold-duotone" className="fs-1" />
                    </div>
                )}
            </div>

            <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1 p-3">
                {/* Campaign Reference and Budget */}
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                    <div style={{ flex: '1', minWidth: '140px' }}>
                        <h6 className="text-dark fw-semibold mb-1 d-flex align-items-center flex-wrap gap-1" style={{ fontSize: '14px', lineHeight: '1.4', wordBreak: 'break-all' }}>
                            Ref: {reference}
                            <span
                                role="button"
                                className="text-muted cursor-pointer hover-text-primary p-1"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    navigator.clipboard.writeText(reference);
                                    toast.success("Reference copied!");
                                }}
                                title="Copy Reference"
                            >
                                <IconifyIcon icon="solar:copy-bold-duotone" className="fs-14" />
                            </span>
                        </h6>
                        <div className="text-muted small">
                            {items?.length || 0} Ad Slots
                        </div>
                    </div>
                    <div className="text-sm-end" style={{ minWidth: '100px' }}>
                        <div className="text-muted small mb-0" style={{ fontSize: '11px' }}>Budget</div>
                        <div className="d-flex align-items-baseline gap-1 justify-content-sm-end">
                            <span className="text-muted" style={{ fontSize: '10px' }}>{currency || 'NGN'}</span>
                            <h5 className="mb-0 fw-bold text-dark" style={{ fontSize: '17px' }}>{formatCurrency(Number(amount))}</h5>
                        </div>
                    </div>
                </div>


                {/* Payment Method */}
                <div className="mb-2 d-flex justify-content-between align-items-center">
                    {method && (
                        <div className="d-flex align-items-center gap-1">
                            <IconifyIcon icon="solar:card-bold-duotone" className="fs-14" style={{ color: '#003380' }} />
                            <div>
                                <div className="text-muted small" style={{ fontSize: '11px' }}>Payment</div>
                                <div className="text-dark fw-medium small">{method}</div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Remark */}
                {remark && (
                    <div className="mb-2">
                        <div className="d-flex align-items-start gap-1">
                            <IconifyIcon icon="solar:notes-bold-duotone" className="fs-14 mt-1" style={{ color: '#003380' }} />
                            <div className="flex-grow-1">
                                <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Remark</div>
                                <div className="text-dark small text-truncate">{remark}</div>

                            </div>
                        </div>
                    </div>
                )}

                {/* Advertiser Info */}
                {(campaign.advertiser || user) && (
                    <div className="mb-2">
                        <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Advertiser</div>
                        <div className="d-flex align-items-center gap-2">
                            {(campaign.advertiser?.avatarUrl || user?.avatarUrl) ? (
                                <Image
                                    src={formatUrl(campaign.advertiser?.avatarUrl || user?.avatarUrl || '')}
                                    alt={campaign.advertiser?.name || user?.name || ''}
                                    width={32}
                                    height={32}
                                    className="rounded-circle"
                                    style={{ objectFit: 'cover' }}
                                />
                            ) : (
                                <div className="rounded-circle bg-light-subtle d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                                    <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-14" />
                                </div>
                            )}
                            <div className="flex-grow-1">
                                <span className="text-dark fw-medium small d-block" style={{ fontSize: '13px' }}>
                                    {campaign.advertiser?.name || user?.name}
                                </span>
                                {campaign.advertiser && (
                                    <div className="d-flex align-items-center gap-2 mt-1">
                                        <div className="d-flex align-items-center gap-1">
                                            <IconifyIcon icon="solar:star-bold" className="text-warning" width={10} height={10} />
                                            <span className="text-muted" style={{ fontSize: '10px' }}>{campaign.advertiser.averageRating || 0}</span>
                                        </div>
                                        <div className="d-flex align-items-center gap-1">
                                            <IconifyIcon icon="solar:heart-bold" className="text-danger" width={10} height={10} />
                                            <span className="text-muted" style={{ fontSize: '10px' }}>{campaign.advertiser.totalLikes || 0}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Date */}
                <div className="mt-auto pt-2 border-top">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="text-muted small">
                            {new Date(createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-3 d-flex flex-wrap gap-2 align-items-center">

                    {/* Dropdown (Left) */}
                    <Dropdown onClick={(e) => e.stopPropagation()}>
                        <Dropdown.Toggle
                            as={"a"}
                            className="btn btn-soft-primary border border-primary-subtle content-none"
                            style={{ minWidth: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <IconifyIcon icon="bx:dots-horizontal-rounded" />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (onView) onView(id);
                                    else router.push(`/ad-campaigns/${id}`);
                                }}
                            >
                                <IconifyIcon icon="bx:show" className="me-2" />
                                View Campaign
                            </Dropdown.Item>
                            <Dropdown.Item
                                onClick={(e) => {
                                    e.stopPropagation();
                                    router.push(`/ads-placements?campaignId=${id}`);
                                }}
                            >
                                <IconifyIcon icon="solar:clapperboard-edit-bold-duotone" className="me-2" />
                                View Placements
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>

                    {/* Cancel Button - Restricted for advertisers once approved */}
                    {/* Cancel Button - Restricted for advertisers once approved */}
                    {!isCancelled && (mode === "admin" || isPending) && (onCancel || onAdminCancel) && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleCancelClick();
                            }}
                            className="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 flex-grow-1"
                        >
                            <IconifyIcon icon="bx:x-circle" className="align-middle" /> Cancel
                        </button>
                    )}

                    {/* Primary Action: Pause/Resume */}
                    {!isCancelled && (
                        <>
                            {isPaused && onResume && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onResume(id);
                                    }}
                                    className="btn d-flex align-items-center justify-content-center gap-1 flex-grow-1"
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
                                    <IconifyIcon icon="bx:play-circle" className="align-middle" /> Resume
                                </button>
                            )}
                            {isActive && onPause && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onPause(id);
                                    }}
                                    className="btn d-flex align-items-center justify-content-center gap-1 flex-grow-1"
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
                                    <IconifyIcon icon="bx:pause-circle" className="align-middle" /> Pause
                                </button>
                            )}
                            {isPending && mode === "admin" && onApprove && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onApprove(id);
                                    }}
                                    className="btn d-flex align-items-center justify-content-center gap-1 flex-grow-1"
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
                                    <IconifyIcon icon="bx:check-circle" className="align-middle" /> Approve
                                </button>
                            )}
                        </>
                    )}

                    {/* Cancelled State */}
                    {isCancelled && (
                        <button
                            disabled
                            className="btn btn-danger d-flex align-items-center justify-content-center gap-1 flex-grow-1"
                        >
                            <IconifyIcon icon="bx:x-circle" className="align-middle" /> Cancelled
                        </button>
                    )}
                </div>

                <span className="position-absolute top-0 end-0 p-3">{getStatusBadge(status)}</span>
            </CardBody>
        </Card>
    );
};

export default AdCampaignCard;
