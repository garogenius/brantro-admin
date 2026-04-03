"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { formatCurrency, formatUrl } from "@/types/utils";
import { Card, CardBody, Badge } from "react-bootstrap";
import { TemplateOrderModel } from "@/types/template-order.model";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getStatusBadge } from "@/utils/other";

interface TemplateOrderCardProps {
    order: TemplateOrderModel;
    onView?: (id: number) => void;
    onConfirm?: (id: number) => void;
}

const TemplateOrderCard = ({
    order,
    onView,
    onConfirm,
}: TemplateOrderCardProps) => {
    const router = useRouter();
    const { id, amount, status, user, templates, createdAt, paymentRef, currency, method, remark } = order;

    // Get first template item for display
    const primaryTemplate = templates && templates.length > 0 ? templates[0] : null;
    const templateThumbnail = primaryTemplate?.thumbnail;
    const templateTitle = primaryTemplate?.title;


    const handleCardClick = (e: React.MouseEvent) => {
        // Don't navigate if clicking on buttons or links
        if ((e.target as HTMLElement).closest("button, a")) return;
        if (onView) onView(id);
        else router.push(`/template-orders/${id}`);
    };

    return (
        <Card
            className="position-relative h-100 w-100 d-flex flex-column cursor-pointer"
            onClick={handleCardClick}
            style={{ cursor: "pointer" }}
        >
            {/* Template Thumbnail */}
            <div className="position-relative bg-light rounded-top overflow-hidden" style={{ height: 120 }}>
                {templateThumbnail ? (
                    <Image
                        src={formatUrl(templateThumbnail)}
                        alt={templateTitle || "Template"}
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                ) : (
                    <div className="d-flex h-100 align-items-center justify-content-center text-secondary">
                        <IconifyIcon icon="solar:gift-bold-duotone" className="fs-1" />
                    </div>
                )}
            </div>

            <CardBody className="bg-light-subtle rounded-bottom d-flex flex-column flex-grow-1 p-3">
                {/* Template Title and Total Amount - Side by Side */}
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="flex-grow-1">
                        <h6 className="text-dark fw-semibold mb-1" style={{ fontSize: '15px', lineHeight: '1.3' }}>
                            {templateTitle || `Order #${id}`}
                        </h6>
                        {templates && templates.length > 1 && (
                            <Badge bg="light" text="dark" className="small px-2 py-1">
                                +{templates.length - 1} more item{templates.length - 1 > 1 ? 's' : ''}
                            </Badge>
                        )}
                    </div>
                    <div className="text-end flex-shrink-0">
                        <div className="text-muted small mb-1">Total Amount</div>
                        <div className="d-flex align-items-baseline gap-1 justify-content-end">
                            <span className="text-muted small">{currency || 'NGN'}</span>
                            <h4 className="mb-0 fw-bold text-dark" style={{ fontSize: '20px' }}>{formatCurrency(amount)}</h4>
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
                    {templates && templates.length > 0 && (
                        <div className="text-end">
                            <div className="text-muted small mb-1" style={{ fontSize: '11px' }}>Items</div>
                            <div className="d-flex align-items-center gap-1 justify-content-end">
                                <IconifyIcon icon="solar:layers-bold-duotone" className="fs-18" style={{ color: '#003380' }} />
                                <h5 className="mb-0 fw-bold text-dark" style={{ fontSize: '18px' }}>{templates.length}</h5>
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

                {/* Buyer Info - Compact */}
                {user && (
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
                            <div className="text-muted small">Ref: {paymentRef}</div>
                        )}
                    </div>
                </div>

                {/* Action buttons */}
                <div className="mt-3 d-flex gap-2 mt-auto">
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

                <span className="position-absolute top-0 end-0 p-3">{getStatusBadge(status)}</span>
            </CardBody>
        </Card>
    );
};

export default TemplateOrderCard;
