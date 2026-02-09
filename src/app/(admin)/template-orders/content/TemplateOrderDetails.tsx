"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge, Table } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useTemplateOrders from "@/hooks/useTemplateOrders";
import type { TemplateOrderModel } from "@/types/template-order.model";
import { formatCurrency, formatUrl } from "@/types/utils";
import { getStatusBadge } from "@/utils/other";
import Image from "next/image";

const TemplateOrderDetails = () => {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const { getOrderById, templateOrder, fetching, loading, confirmPayment } = useTemplateOrders();
    const [order, setOrder] = useState<TemplateOrderModel | null>(null);

    useEffect(() => {
        if (params?.id) {
            getOrderById(Number(params.id));
        }
    }, [params?.id, getOrderById]);

    useEffect(() => {
        if (templateOrder) {
            setOrder(templateOrder);
        }
    }, [templateOrder]);


    if (fetching && !order) {
        return <div className="p-5 text-center"><div className="spinner-border text-primary" role="status"></div></div>;
    }

    if (!order) {
        return (
            <Card>
                <CardBody className="text-center py-5">
                    <p className="mb-0">Template Order not found</p>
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
                        <CardTitle as="h4" className="mb-0">Order Items</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <Table responsive className="align-middle">
                            <thead className="bg-light">
                                <tr>
                                    <th>Preview</th>
                                    <th>Template Name</th>
                                    <th>Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.templates?.map((template) => (
                                    <tr key={template.id}>
                                        <td style={{ width: '100px' }}>
                                            <div style={{ width: '80px', height: '60px', position: 'relative' }}>
                                                {template.thumbnail ? (
                                                    <Image
                                                        src={formatUrl(template.thumbnail)}
                                                        alt={template.title}
                                                        fill
                                                        className="rounded object-fit-cover"
                                                    />
                                                ) : (
                                                    <div className="bg-light rounded w-100 h-100 d-flex align-items-center justify-content-center">
                                                        <IconifyIcon icon="solar:gift-bold-duotone" className="text-muted" />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="fw-medium text-dark">{template.title || 'Unknown Template'}</div>
                                            <div className="text-muted small">{template.type}</div>
                                        </td>
                                        <td><span className="fw-semibold">{formatCurrency(Number(template.price))}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </CardBody>
                </Card>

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
                <Card className="border-0 shadow-sm mb-3">
                    <CardHeader className="bg-light-subtle">
                        <CardTitle as="h4" className="mb-0">Order Summary</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Status:</span>
                            <span>{getStatusBadge(order.status)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Total Amount:</span>
                            <span className="fw-bold text-dark fs-5">{formatCurrency(order.amount)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Payment Method:</span>
                            <span className="fw-medium">{order.method}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Reference:</span>
                            <span className="small">{order.paymentRef}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Date:</span>
                            <span>{new Date(order.createdAt).toLocaleString()}</span>
                        </div>

                        <hr />
                        <div className="d-grid mt-3 gap-2">
                            {order.status === "PENDING" && (
                                <Button
                                    style={{ backgroundColor: '#003380', borderColor: '#003380' }}
                                    onClick={() => confirmPayment(order.id)}
                                    disabled={loading}
                                >
                                    Confirm Payment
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
                        <CardTitle as="h4" className="mb-0">Customer Info</CardTitle>
                    </CardHeader>
                    <CardBody>
                        <div className="d-flex align-items-center gap-2">
                            <div className="avatar-md bg-light-subtle rounded-circle d-flex align-items-center justify-content-center">
                                <IconifyIcon icon="solar:user-bold-duotone" className="text-primary fs-24" />
                            </div>
                            <div>
                                <div className="fw-bold text-dark">{order.user?.name || 'N/A'}</div>
                                <div className="text-muted small">{order.user?.emailAddress}</div>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </Col>
        </Row>
    );
};

export default TemplateOrderDetails;
