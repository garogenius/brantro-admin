"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table, Badge } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import useAdCampaigns from "@/hooks/useAdCampaigns";
import { useAuthStore } from "@/store/auth.store";
import AdCampaignCard from "./components/AdCampaignCard";
import AdCampaignCardShimmer from "./components/AdCampaignCardShimmer";
import AdCampaignAdminCancelModal from "./components/AdCampaignAdminCancelModal";
import FilterSummary from "@/components/FilterSummary";
import { formatCurrency } from "@/types/utils";

interface AdCampaignListProps {
    mode?: "admin" | "advertiser";
}

const AdCampaignList = ({ mode = "admin" }: AdCampaignListProps) => {
    const user = useAuthStore((s) => s.user);
    const searchParams = useSearchParams();
    const typeParam = searchParams.get("type");
    const adSlotIdParam = searchParams.get("adSlotId");
    const slotNameParam = searchParams.get("slotName");
    const locationIdParam = searchParams.get("locationId");

    const {
        adCampaigns,
        fetching,
        loading,
        getAllCampaigns,
        getMyCampaigns,
        currentPage,
        totalPages,
        setCurrentPage,
        search,
        setSearch,
        filter,
        setFilter,
        pauseCampaign,
        resumeCampaign,
        cancelCampaign,
        adminCancelCampaign,
        approveCampaign,
    } = useAdCampaigns({
        ...(typeParam ? { type: typeParam } : {}),
        ...(adSlotIdParam ? { adSlotId: Number(adSlotIdParam) } : {}),
        ...(locationIdParam ? { locationId: Number(locationIdParam) } : {})
    } as any);

    const router = useRouter();
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [cancelTargetId, setCancelTargetId] = useState<number | null>(null);

    useEffect(() => {
        if (typeParam) {
            setFilter((prev) => ({ ...prev, type: typeParam }));
        } else {
            setFilter((prev) => {
                const newFilter = { ...prev };
                delete newFilter.type;
                return newFilter;
            });
        }
    }, [typeParam, setFilter]);

    useEffect(() => {
        if (adSlotIdParam) {
            setFilter((prev) => ({ ...prev, adSlotId: Number(adSlotIdParam) }));
        } else {
            setFilter((prev) => {
                const newFilter = { ...prev };
                delete newFilter.adSlotId;
                return newFilter;
            });
        }
    }, [adSlotIdParam, setFilter]);

    useEffect(() => {
        if (locationIdParam) {
            setFilter((prev) => ({ ...prev, locationId: Number(locationIdParam) }));
        } else {
            setFilter((prev) => {
                const newFilter = { ...prev };
                delete newFilter.locationId;
                return newFilter;
            });
        }
    }, [locationIdParam, setFilter]);

    const isAdmin = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

    useEffect(() => {
        if (isAdmin) {
            getAllCampaigns();
        } else {
            getMyCampaigns();
        }
    }, [isAdmin, getAllCampaigns, getMyCampaigns, filter]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page - 1);
    };

    const refreshList = () => {
        if (isAdmin) {
            getAllCampaigns();
        } else {
            getMyCampaigns();
        }
    };

    const getPageTitle = () => {
        let baseTitle = mode === "admin" ? "All Ad Campaigns" : (user?.role === 'ADVERTISER' ? "My Ad Campaigns" : "Ad Campaigns");
        if (slotNameParam) return `All Ad Campaigns for ${slotNameParam}`;
        if (typeParam === "BILLBOARD") return `Billboard ${baseTitle}`;
        if (typeParam === "SCREEN") return `Digital Screen ${baseTitle}`;
        if (typeParam === "WALL") return `Wall ${baseTitle}`;
        if (typeParam === "VEHICLE") return `Vehicle ${baseTitle}`;
        return baseTitle;
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "PENDING":
                return <Badge style={{ backgroundColor: '#003380', color: '#fff' }}>Pending</Badge>;
            case "ACTIVE":
                return <Badge bg="success">Active</Badge>;
            case "PAUSED":
                return <Badge bg="warning">Paused</Badge>;
            case "CANCELLED":
                return <Badge bg="danger">Cancelled</Badge>;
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
                            {getPageTitle()}
                        </CardTitle>

                        <div className="d-flex flex-wrap gap-2">
                            <SearchInput
                                placeholder="Search campaigns..."
                                value={search}
                                onChange={(val) => {
                                    setSearch(val);
                                    setCurrentPage(0);
                                }}
                                onSearch={() => {
                                    if (isAdmin) getAllCampaigns();
                                    else getMyCampaigns();
                                }}
                            />

                            <FilterButton
                                title="Status"
                                options={[
                                    { label: "All", value: "" },
                                    { label: "Pending", value: "PENDING" },
                                    { label: "Active", value: "ACTIVE" },
                                    { label: "Paused", value: "PAUSED" },
                                    { label: "Cancelled", value: "CANCELLED" },
                                ]}
                                onSelect={(v) => {
                                    setFilter((prev) => ({ ...prev, status: v.toString() }));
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
                    {fetching && <AdCampaignCardShimmer />}

                    {!fetching && adCampaigns.length === 0 && (
                        <EmptyState title="Ad Campaigns" message="No campaigns found" />
                    )}

                    {!fetching && adCampaigns.length > 0 && (
                        <>
                            {viewMode === "grid" ? (
                                <div className="row g-2">
                                    {adCampaigns.map((campaign) => (
                                        <div key={campaign.id} className="col-md-6 col-xl-4 d-flex">
                                            <AdCampaignCard
                                                campaign={campaign}
                                                mode={mode}
                                                onView={(id) => router.push(`/ad-campaigns/${id}`)}
                                                onPause={(id) => pauseCampaign(id, undefined, refreshList)}
                                                onResume={(id) => resumeCampaign(id, refreshList)}
                                                onCancel={(id) => cancelCampaign(id, undefined, refreshList)}
                                                onAdminCancel={(id) => {
                                                    setCancelTargetId(id);
                                                    setShowCancelModal(true);
                                                }}
                                                onApprove={(id) => approveCampaign(id, refreshList)}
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
                                                    <th>Campaign ID</th>
                                                    <th>Reference</th>
                                                    <th>Advertiser</th>
                                                    <th>Amount</th>
                                                    <th>Status</th>
                                                    <th>Created At</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {adCampaigns.map((campaign) => (
                                                    <tr key={campaign.id}>
                                                        <td>#{campaign.id}</td>
                                                        <td>{campaign.reference}</td>
                                                        <td>{campaign.user?.name || "N/A"}</td>
                                                        <td className="fw-semibold text-dark">{formatCurrency(Number(campaign.amount))}</td>
                                                        <td>{getStatusBadge(campaign.status)}</td>
                                                        <td>{new Date(campaign.createdAt).toLocaleDateString()}</td>
                                                        <td>
                                                            <div className="d-flex gap-2">
                                                                <button
                                                                    onClick={() => router.push(`/ad-campaigns/${campaign.id}`)}
                                                                    className="btn btn-sm btn-outline-dark"
                                                                    title="View Details"
                                                                >
                                                                    <IconifyIcon icon="bx:show" />
                                                                </button>
                                                                <button
                                                                    onClick={() => router.push(`/ad-placements?campaignId=${campaign.id}`)}
                                                                    className="btn btn-sm btn-soft-primary"
                                                                    title="View Placements"
                                                                >
                                                                    <IconifyIcon icon="solar:clapperboard-edit-bold-duotone" />
                                                                </button>
                                                                {campaign.status === "ACTIVE" && (
                                                                    <button
                                                                        onClick={() => pauseCampaign(campaign.id, undefined, refreshList)}
                                                                        className="btn btn-sm btn-warning"
                                                                        title="Pause Campaign"
                                                                        disabled={loading}
                                                                    >
                                                                        <IconifyIcon icon="bx:pause" />
                                                                    </button>
                                                                )}
                                                                {campaign.status === "PAUSED" && (
                                                                    <button
                                                                        onClick={() => resumeCampaign(campaign.id, refreshList)}
                                                                        className="btn btn-sm btn-success"
                                                                        title="Resume Campaign"
                                                                        disabled={loading}
                                                                    >
                                                                        <IconifyIcon icon="bx:play" />
                                                                    </button>
                                                                )}
                                                                {campaign.status !== "CANCELLED" && (isAdmin || campaign.status === "PENDING") && (
                                                                    <button
                                                                        onClick={() => {
                                                                            if (isAdmin) {
                                                                                setCancelTargetId(campaign.id);
                                                                                setShowCancelModal(true);
                                                                            } else {
                                                                                cancelCampaign(campaign.id, undefined, refreshList);
                                                                            }
                                                                        }}
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        title="Cancel Campaign"
                                                                        disabled={loading}
                                                                    >
                                                                        <IconifyIcon icon="bx:x-circle" />
                                                                    </button>
                                                                )}
                                                                {campaign.status === "PENDING" && isAdmin && (
                                                                    <button
                                                                        onClick={() => approveCampaign(campaign.id, refreshList)}
                                                                        className="btn btn-sm"
                                                                        style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                                                                        title="Approve Campaign"
                                                                        disabled={loading}
                                                                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                                                                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                                                                    >
                                                                        <IconifyIcon icon="bx:check-circle" />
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

                    {adCampaigns.length > 0 && totalPages > 1 && (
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
            <AdCampaignAdminCancelModal
                show={showCancelModal}
                onHide={() => {
                    setShowCancelModal(false);
                    setCancelTargetId(null);
                }}
                loading={loading}
                onSubmit={async (values) => {
                    if (cancelTargetId) {
                        await adminCancelCampaign(cancelTargetId, values.reason, values.refund, () => {
                            refreshList();
                            setShowCancelModal(false);
                            setCancelTargetId(null);
                        });
                    }
                }}
            />
        </Row>
    );
};

export default AdCampaignList;
