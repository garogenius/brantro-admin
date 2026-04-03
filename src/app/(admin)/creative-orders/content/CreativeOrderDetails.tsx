"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge, Table } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useCreativeOrders from "@/hooks/useCreativeOrders";
import type { CreativeOrderModel } from "@/types/creative-order.model";
import { formatCurrency, formatUrl } from "@/types/utils";
import Image from "next/image";
import Link from "next/link";

const CreativeOrderDetails = () => {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const { getOrderById, creativeOrder, fetching, loading, confirmPayment } = useCreativeOrders();
    const [order, setOrder] = useState<CreativeOrderModel | null>(null);

    useEffect(() => {
        if (params?.id) {
            getOrderById(Number(params.id));
        }
    }, [params?.id, getOrderById]);

    useEffect(() => {
        if (creativeOrder) {
            setOrder(creativeOrder);
        }
    }, [creativeOrder]);

    const getStatusBadge = (status?: string) => {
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

    if (fetching && !order) {
        return <div className="p-5 text-center"><div className="spinner-border text-primary" role="status"></div></div>;
    }

    if (!order) {
        return (
            <Card>
                <CardBody className="text-center py-5">
                    <p className="mb-0">Creative Order not found</p>
                    <Button variant="link" onClick={() => router.back()}>Go Back</Button>
                </CardBody>
            </Card>
        );
    }

    // Use creatives array if available, otherwise fall back to items
    const displayItems = order.creatives || order.items?.map(item => item.creative).filter(Boolean) || [];

    return (
        <Row>
            <Col xl={8} lg={7}>
                {/* Order Items */}
                <Card className="border-0 shadow-sm mb-3">
                    <CardHeader className="bg-light-subtle">
                        <CardTitle as="h4" className="mb-0">Order Items ({displayItems.length})</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <Table responsive className="align-middle">
                            <thead className="bg-light">
                                <tr>
                                    <th>Preview</th>
                                    <th>Creative Details</th>
                                    <th>Type & Format</th>
                                    <th>Dimensions</th>
                                    <th>Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayItems.map((creative: any, index: number) => (
                                    <tr key={creative?.id || index}>
                                        <td style={{ width: '100px' }}>
                                            <div style={{ width: '80px', height: '60px', position: 'relative' }}>
                                                {creative?.thumbnail ? (
                                                    <Image
                                                        src={formatUrl(creative.thumbnail)}
                                                        alt={creative.title}
                                                        fill
                                                        className="rounded object-fit-cover"
                                                    />
                                                ) : (
                                                    <div className="bg-light rounded w-100 h-100 d-flex align-items-center justify-content-center">
                                                        <IconifyIcon icon="solar:palette-bold-duotone" className="text-muted" />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="fw-medium text-dark">{creative?.title || 'Unknown Creative'}</div>
                                            {creative?.description && (
                                                <div className="text-muted small" dangerouslySetInnerHTML={{ __html: creative.description.substring(0, 100) + '...' }} />
                                            )}
                                        </td>
                                        <td>
                                            <Badge bg="light" text="dark" className="mb-1">{creative?.type || 'N/A'}</Badge>
                                            <div className="text-muted small">{creative?.format || 'N/A'}</div>
                                        </td>
                                        <td>
                                            {creative?.width && creative?.height ? (
                                                <div className="text-dark small">{creative.width} × {creative.height}px</div>
                                            ) : (
                                                <span className="text-muted small">N/A</span>
                                            )}
                                            {creative?.durationInSeconds && (
                                                <div className="text-muted small">{creative.durationInSeconds}s</div>
                                            )}
                                        </td>
                                        <td className="fw-semibold text-dark">
                                            {creative?.price ? formatCurrency(Number(creative.price)) : 'N/A'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </CardBody>
                </Card>

                {/* Charge Breakdown */}
                {order.chargeBreakdown && (
                    <Card className="border-0 shadow-sm mb-3">
                        <CardHeader className="bg-light-subtle">
                            <CardTitle as="h4" className="mb-0">Charge Breakdown</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Subtotal:</span>
                                <span className="fw-medium">{formatCurrency(order.chargeBreakdown.subtotal)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">VAT Amount:</span>
                                <span className="fw-medium">{formatCurrency(order.chargeBreakdown.vatAmount)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Platform Fee:</span>
                                <span className="fw-medium">{formatCurrency(order.chargeBreakdown.platformFee)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Service Charge:</span>
                                <span className="fw-medium">{formatCurrency(order.chargeBreakdown.serviceCharge)}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-dark">Total Payable:</span>
                                <span className="fw-bold text-dark fs-5">{formatCurrency(order.chargeBreakdown.totalPayable)}</span>
                            </div>
                            <div className="d-flex justify-content-between">
                                <span className="text-success fw-medium">Seller Net Amount:</span>
                                <span className="text-success fw-bold">{formatCurrency(order.chargeBreakdown.sellerNetAmount)}</span>
                            </div>
                        </CardBody>
                    </Card>
                )}

                {/* Remark */}
                {order.remark && (
                    <Card className="border-0 shadow-sm mb-3">
                        <CardHeader className="bg-light-subtle">
                            <CardTitle as="h4" className="mb-0">Remarks</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <p className="mb-0">{order.remark}</p>
                        </CardBody>
                    </Card>
                )}
            </Col>

            <Col xl={4} lg={5}>
                {/* Order Summary */}
                <Card className="border-0 shadow-sm mb-3">
                    <CardHeader className="bg-light-subtle">
                        <CardTitle as="h4" className="mb-0">Order Summary</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Status:</span>
                            <span>{getStatusBadge(order.status)}</span>
                        </div>
                        {order.settled !== undefined && (
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Settlement:</span>
                                <Badge bg={order.settled ? "success" : "warning"}>
                                    {order.settled ? "Settled" : "Pending"}
                                </Badge>
                            </div>
                        )}
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Total Amount:</span>
                            <span className="fw-bold text-dark fs-5">{formatCurrency(order.amount)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Payment Method:</span>
                            <span className="fw-medium">{order.method}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Payment Ref:</span>
                            <span className="small">{order.paymentRef}</span>
                        </div>
                        {order.groupRef && (
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Group Ref:</span>
                                <span className="small">{order.groupRef}</span>
                            </div>
                        )}
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Created:</span>
                            <span>{new Date(order.createdAt).toLocaleString()}</span>
                        </div>
                        {order.completedAt && (
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Completed:</span>
                                <span className="text-success">{new Date(order.completedAt).toLocaleString()}</span>
                            </div>
                        )}

                        <hr />
                        <div className="d-grid mt-3 gap-2">
                            {order.status === "PENDING" && (
                                <Button
                                    style={{ backgroundColor: '#003380', borderColor: '#003380' }}
                                    onClick={() => confirmPayment(order.id)}
                                    disabled={loading}
                                >
                                    <IconifyIcon icon="bx:check-circle" className="me-1" />
                                    Confirm Payment
                                </Button>
                            )}
                            <Button variant="outline-secondary" onClick={() => router.back()}>
                                <IconifyIcon icon="bx:arrow-back" className="me-1" />
                                Back to List
                            </Button>
                        </div>
                    </CardBody>
                </Card>

                {/* Creator Info */}
                {order.creator && (
                    <Card className="border-0 shadow-sm mb-3">
                        <CardHeader className="bg-light-subtle">
                            <CardTitle as="h4" className="mb-0">Creator Info</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                {(order.creator as any).avatarUrl ? (
                                    <Image
                                        src={formatUrl((order.creator as any).avatarUrl)}
                                        alt={order.creator.name || "Creator"}
                                        width={60}
                                        height={60}
                                        className="rounded-circle"
                                        style={{ objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div className="avatar-md bg-light-subtle rounded-circle d-flex align-items-center justify-content-center">
                                        <IconifyIcon icon="solar:user-bold-duotone" className="text-primary fs-24" />
                                    </div>
                                )}
                                <div className="flex-grow-1">
                                    <Link
                                        href={`/user/details?id=${order.creator.id}`}
                                        className="fw-bold text-dark text-decoration-none d-flex align-items-center gap-1"
                                    >
                                        {order.creator.name}
                                        <IconifyIcon icon="bx:show" style={{ color: '#003380' }} />
                                    </Link>
                                    <div className="text-muted small">{order.creator.emailAddress}</div>
                                    {order.creator.phoneNumber && (
                                        <div className="text-muted small">{order.creator.phoneNumber}</div>
                                    )}
                                </div>
                            </div>
                            <div className="d-flex gap-3">
                                <div className="d-flex align-items-center gap-1">
                                    <IconifyIcon icon="solar:star-bold" className="text-warning" />
                                    <span className="fw-medium">{Number((order.creator as any)?.averageRating ?? 0).toFixed(1)}</span>
                                </div>
                                <div className="d-flex align-items-center gap-1">
                                    <IconifyIcon icon="solar:heart-bold" className="text-danger" />
                                    <span className="fw-medium">{(order.creator as any)?.totalLikes ?? 0}</span>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                )}

                {/* Customer Info */}
                <Card className="border-0 shadow-sm mb-3">
                    <CardHeader className="bg-light-subtle">
                        <CardTitle as="h4" className="mb-0">Customer Info</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <div className="d-flex align-items-center gap-3">
                            {(order.user as any)?.avatarUrl ? (
                                <Image
                                    src={formatUrl((order.user as any).avatarUrl)}
                                    alt={order.user?.name || "Customer"}
                                    width={60}
                                    height={60}
                                    className="rounded-circle"
                                    style={{ objectFit: 'cover' }}
                                />
                            ) : (
                                <div className="avatar-md bg-light-subtle rounded-circle d-flex align-items-center justify-content-center">
                                    <IconifyIcon icon="solar:user-bold-duotone" className="text-primary fs-24" />
                                </div>
                            )}
                            <div>
                                <Link
                                    href={`/user/details?id=${order.user?.id}`}
                                    className="fw-bold text-dark text-decoration-none d-flex align-items-center gap-1"
                                >
                                    {order.user?.name || 'N/A'}
                                    <IconifyIcon icon="bx:show" style={{ color: '#003380' }} />
                                </Link>
                                <div className="text-muted small">{order.user?.emailAddress}</div>
                                {order.user?.phoneNumber && (
                                    <div className="text-muted small">{order.user.phoneNumber}</div>
                                )}
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </Col>
        </Row>
    );
};

export default CreativeOrderDetails;
