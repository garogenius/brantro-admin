"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table, Badge } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useCreativeOrders from "@/hooks/useCreativeOrders";
import CreativeOrderCard from "./components/CreativeOrderCard";
import CreativeOrderCardShimmer from "./components/CreativeOrderCardShimmer";
import FilterSummary from "@/components/FilterSummary";
import { formatCurrency } from "@/types/utils";

interface CreativeOrderListProps {
    mode?: "admin" | "buyer";
}

const CreativeOrderList = ({ mode = "admin" }: CreativeOrderListProps) => {
    const searchParams = useSearchParams();
    const creativeId = searchParams.get("creativeId");
    const {
        creativeOrders,
        fetching,
        loading,
        getAllOrders,
        getMyOrders,
        currentPage,
        totalPages,
        setCurrentPage,
        search,
        setSearch,
        filter,
        setFilter,
        confirmPayment,
    } = useCreativeOrders();

    const router = useRouter();
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    useEffect(() => {
        if (creativeId) {
            const idNum = Number(creativeId);
            if (!isNaN(idNum)) {
                setFilter((prev) => ({ ...prev, creativeId: idNum }));
            }
        }
    }, [creativeId]);

    useEffect(() => {
        if (mode === "admin") {
            getAllOrders();
        } else {
            getMyOrders();
        }
    }, [mode, getAllOrders, getMyOrders]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page - 1);
    };

    const getStatusBadge = (status: string) => {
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

    return (
        <Row>
            <Col lg={12}>
                <Card className="border-0 shadow-sm mb-0">
                    <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <CardTitle as="h4" className="mb-0">
                            {creativeId ? `Creative Orders (Creative #${creativeId})` : mode === "admin" ? "All Creative Orders" : "My Creative Orders"}
                        </CardTitle>

                        <div className="d-flex flex-wrap gap-2">
                            <SearchInput
                                placeholder="Search orders..."
                                value={search}
                                onChange={(val) => {
                                    setSearch(val);
                                    setCurrentPage(0);
                                }}
                                onSearch={() => {
                                    if (mode === "admin") getAllOrders();
                                    else getMyOrders();
                                }}
                            />

                            <FilterButton
                                title="Status"
                                options={[
                                    { label: "All", value: "" },
                                    { label: "Pending", value: "PENDING" },
                                    { label: "Success", value: "SUCCESS" },
                                    { label: "Failed", value: "FAILED" },
                                ]}
                                onSelect={(v) => {
                                    setFilter({ status: v.toString() });
                                    setCurrentPage(0);
                                }}
                            />

                            <ButtonGroup aria-label="View mode">
                                <Button
                                    size="sm"
                                    variant="light"
                                    className={viewMode === "list" ? 'btn-view-mode-list' : ''}
                                    onClick={() => setViewMode("list")}
                                >
                                    List
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={() => setViewMode("grid")}
                                    style={viewMode === "grid" ? { backgroundColor: '#003380', borderColor: '#003380', color: '#fff' } : {}}
                                >
                                    Grid
                                </Button>
                            </ButtonGroup>
                        </div>
                    </CardHeader>
                </Card>
                <FilterSummary filter={filter} />

                <div className="mt-3">
                    {fetching && <CreativeOrderCardShimmer />}

                    {!fetching && creativeOrders.length === 0 && (
                        <EmptyState title="Creative Orders" message="No creative orders found" />
                    )}

                    {!fetching && creativeOrders.length > 0 && (
                        <>
                            {viewMode === "grid" ? (
                                <div className="row g-3">
                                    {creativeOrders.map((order) => (
                                        <div key={order.id} className="col-md-6 col-xl-4 d-flex">
                                            <CreativeOrderCard
                                                order={order}
                                                onView={(id) => router.push(`/creative-orders/${id}`)}
                                                onConfirm={mode === "admin" ? confirmPayment : undefined}
                                            />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <Card className="shadow-sm">
                                    <div className="table-responsive">
                                        <Table className="align-middle mb-0 table-hover table-centered">
                                            <thead className="bg-light-subtle">
                                                <tr>
                                                    <th>Order ID</th>
                                                    <th>Buyer</th>
                                                    <th>Amount</th>
                                                    <th>Method</th>
                                                    <th>Status</th>
                                                    <th>Date</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {creativeOrders.map((order) => (
                                                    <tr key={order.id}>
                                                        <td>#{order.id}</td>
                                                        <td>{order.user?.name || "N/A"}</td>
                                                        <td className="fw-semibold text-dark">{formatCurrency(order.amount)}</td>
                                                        <td>{order.method}</td>
                                                        <td>{getStatusBadge(order.status)}</td>
                                                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                                        <td>
                                                            <div className="d-flex gap-2">
                                                                <button
                                                                    onClick={() => router.push(`/creative-orders/${order.id}`)}
                                                                    className="btn btn-sm btn-outline-dark"
                                                                    title="View Details"
                                                                >
                                                                    <IconifyIcon icon="bx:show" />
                                                                </button>
                                                                {mode === "admin" && order.status === "PENDING" && (
                                                                    <button
                                                                        onClick={() => confirmPayment(order.id)}
                                                                        className="btn btn-sm"
                                                                        style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                                                                        title="Confirm Payment"
                                                                    >
                                                                        <IconifyIcon icon="bx:check-shield" />
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </div>
                                </Card>
                            )}
                        </>
                    )}

                    {creativeOrders.length > 0 && totalPages > 1 && (
                        <div className="mt-3">
                            <Pagination
                                currentPage={currentPage + 1}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        </div>
                    )}
                </div>
            </Col>
        </Row>
    );
};

export default CreativeOrderList;
