"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency, formatUrl } from "@/types/utils";
import { Card, CardBody, Badge } from "react-bootstrap";
import { CreativeOrderModel } from "@/types/creative-order.model";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";

interface CreativeOrderCardProps {
    order: CreativeOrderModel;
    onView?: (id: number) => void;
    onConfirm?: (id: number) => void;
}

const CreativeOrderCard = ({
    order,
    onView,
    onConfirm,
}: CreativeOrderCardProps) => {
    const router = useRouter();
    const { id, amount, status, user, creator, items, createdAt, paymentRef, currency, method, remark, creatives } = order;

    // Get first creative for display - check both items and creatives array
    const primaryCreative = creatives && creatives.length > 0
        ? creatives[0]
        : (items && items.length > 0 ? items[0]?.creative : null);

    const creativeThumbnail = primaryCreative?.thumbnail;
    const creativeTitle = primaryCreative?.title;
    const creativeType = primaryCreative?.type;
    const totalItems = creatives?.length || items?.length || 0;

    const getStatusBadge = () => {
        switch (status) {
            case "PENDING":
                return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
            case "PAID":
            case "COMPLETED":
            case "SUCCESS":
                return <Badge bg="success">Success</Badge>;
            case "CANCELLED":
            case "FAILED":
                return <Badge bg="danger">Failed</Badge>;
            default:
                return <Badge bg="secondary">{status}</Badge>;
        }
    };

    const handleCardClick = (e: React.MouseEvent) => {
        // Don't navigate if clicking on buttons or links
        if ((e.target as HTMLElement).closest("button, a")) return;
        if (onView) onView(id);
        else router.push(`/creative-orders/${id}`);
    };

    return (
        <Card
            className="position-relative h-100 w-100 d-flex flex-column cursor-pointer"
            onClick={handleCardClick}
            style={{ cursor: "pointer" }}
        >
            {/* Creative Thumbnail */}
            <div className="position-relative bg-light rounded-top overflow-hidden" style={{ height: 120 }}>
                {creativeThumbnail ? (
                    <Image
                        src={formatUrl(creativeThumbnail)}
                        alt={creativeTitle || "Creative"}
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                ) : (
                    <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
                        <IconifyIcon icon="solar:palette-bold-duotone" className="fs-1" />
                    </div>
                )}
            </div>

            <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1 p-3">
                {/* Creative Title and Total Amount - Side by Side */}
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                    <div className="flex-grow-1" style={{ minWidth: '140px' }}>
                        <h6 className="text-dark fw-semibold mb-1" style={{ fontSize: '15px', lineHeight: '1.3' }}>
                            {creativeTitle || `Order #${id}`}
                        </h6>
                        {creativeType && (
                            <Badge bg="light" text="dark" className="small px-2 py-1">
                                {creativeType}
                            </Badge>
                        )}
                    </div>
                    <div className="text-sm-end" style={{ minWidth: '100px' }}>
                        <div className="text-muted small mb-1">Total Amount</div>
                        <div className="d-flex align-items-baseline gap-1 justify-content-sm-end">
                            <span className="text-muted small">{currency || 'NGN'}</span>
                            <h4 className="mb-0 fw-bold text-dark" style={{ fontSize: '18px' }}>{formatCurrency(amount)}</h4>
                        </div>
                    </div>
                </div>


                {/* Payment Method and Items Count */}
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
                    {totalItems > 0 && (
                        <div className="text-end">
                            <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Items</div>
                            <div className="d-flex align-items-center gap-1 justify-content-end">
                                <IconifyIcon icon="solar:layers-bold-duotone" className="fs-18" style={{ color: '#003380' }} />
                                <h5 className="mb-0 fw-bold text-dark" style={{ fontSize: '18px' }}>{totalItems}</h5>
                            </div>
                        </div>
                    )}
                </div>

                {/* Remark - Compact */}
                {remark && (
                    <div className="mb-2">
                        <div className="d-flex align-items-start gap-1">
                            <IconifyIcon icon="solar:notes-bold-duotone" className="fs-14 mt-1" style={{ color: '#003380' }} />
                            <div className="flex-grow-1">
                                <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Note</div>
                                <div className="text-dark small">{remark}</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Creator Info - Compact */}
                {creator && (
                    <div className="mb-2">
                        <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Creator</div>
                        <div className="d-flex align-items-center gap-2">
                            {(creator as any).avatarUrl ? (
                                <Image
                                    src={formatUrl((creator as any).avatarUrl)}
                                    alt={creator.name || "Creator"}
                                    width={40}
                                    height={40}
                                    className="rounded-circle"
                                    style={{ objectFit: 'cover' }}
                                />
                            ) : (
                                <div className="rounded-circle bg-light-subtle d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
                                    <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-18" />
                                </div>
                            )}
                            <div className="flex-grow-1">
                                <Link
                                    href={`/user/details?id=${creator.id}`}
                                    className="text-dark fw-medium small text-decoration-none d-inline-block"
                                    onClick={(e) => e.stopPropagation()}
                                    style={{ fontSize: '13px' }}
                                >
                                    {creator.name}
                                    <IconifyIcon icon="bx:show" className="ms-1 fs-12" style={{ color: '#003380' }} />
                                </Link>
                                <div className="d-flex align-items-center gap-2 mt-1">
                                    <div className="d-flex align-items-center gap-1">
                                        <div className="d-flex align-items-center" style={{ gap: '1px' }}>
                                            {Array.from({ length: 5 }).map((_, i) => {
                                                const rating = Number((creator as any)?.averageRating ?? 0);
                                                const filled = i < Math.round(rating);
                                                return (
                                                    <IconifyIcon
                                                        key={i}
                                                        icon={filled ? "solar:star-bold" : "solar:star-linear"}
                                                        className={filled ? "text-warning" : "text-muted"}
                                                        style={{ fontSize: '10px' }}
                                                    />
                                                );
                                            })}
                                        </div>
                                        <span className="text-muted" style={{ fontSize: '10px' }}>
                                            {Number((creator as any)?.averageRating ?? 0).toFixed(1)}
                                        </span>
                                    </div>
                                    <div className="d-flex align-items-center gap-1">
                                        <IconifyIcon
                                            icon="solar:heart-bold"
                                            className="text-danger"
                                            style={{ fontSize: '11px' }}
                                        />
                                        <span className="text-muted" style={{ fontSize: '10px' }}>
                                            {(creator as any)?.totalLikes ?? 0}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Buyer Info - if no creator */}
                {!creator && user && (
                    <div className="mb-2">
                        <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Buyer</div>
                        <div className="d-flex align-items-center gap-2">
                            {(user as any).avatarUrl ? (
                                <Image
                                    src={formatUrl((user as any).avatarUrl)}
                                    alt={user.name || "Buyer"}
                                    width={40}
                                    height={40}
                                    className="rounded-circle"
                                    style={{ objectFit: 'cover' }}
                                />
                            ) : (
                                <div className="rounded-circle bg-light-subtle d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
                                    <IconifyIcon icon="solar:user-bold-duotone" className="text-muted fs-18" />
                                </div>
                            )}
                            <div className="flex-grow-1">
                                <Link
                                    href={`/user/details?id=${user.id}`}
                                    className="text-dark fw-medium small text-decoration-none d-inline-block"
                                    onClick={(e) => e.stopPropagation()}
                                    style={{ fontSize: '13px' }}
                                >
                                    {user.name}
                                    <IconifyIcon icon="bx:show" className="ms-1 fs-12" style={{ color: '#003380' }} />
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Date and Reference - Compact */}
                <div className="mt-auto pt-2 border-top">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="text-muted small">
                            {new Date(createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        {paymentRef && (
                            <div className="text-muted small d-flex align-items-center gap-1" style={{ wordBreak: 'break-all', maxWidth: '150px' }}>
                                <span>Ref: {paymentRef}</span>
                                <span
                                    className="cursor-pointer hover-text-primary"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigator.clipboard.writeText(paymentRef);
                                        toast.success("Reference copied!");
                                    }}
                                >
                                    <IconifyIcon icon="solar:copy-bold-duotone" className="fs-12" />
                                </span>
                            </div>
                        )}

                    </div>
                </div>

                {/* Action buttons */}
                <div className="mt-3 d-flex flex-wrap gap-2 mt-auto">

                    {status === "PENDING" && onConfirm && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onConfirm(id);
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
                            <IconifyIcon icon="bx:check-circle" className="align-middle" /> Confirm Payment
                        </button>
                    )}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            if (onView) onView(id);
                        }}
                        className="btn btn-outline-dark border border-secondary-subtle d-flex align-items-center justify-content-center gap-1 flex-grow-1"
                    >
                        <IconifyIcon icon="bx:show" className="align-middle" /> View
                    </button>
                </div>

                <span className="position-absolute top-0 end-0 p-3">{getStatusBadge()}</span>
            </CardBody>
        </Card>
    );
};

export default CreativeOrderCard;
