"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardHeader, CardTitle, Col, Row, Button, ButtonGroup, Table } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import ConfirmModal from "@/components/ConfirmModal";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useVettingPlans from "@/hooks/useVettingPlans";
import VettingPlanCard from "./components/VettingPlanCard";
import VettingPlanCardShimmer from "./components/VettingPlanCardShimmer";
import VettingPlanTableShimmer from "./components/VettingPlanTableShimmer";
import CreateVettingPlanModal from "./components/CreateVettingPlanModal";
import UpdateVettingPlanModal from "./components/UpdateVettingPlanModal";
import FilterSummary from "@/components/FilterSummary";
import { VettingPlanModel } from "@/types/vetting-plan.model";
import { formatCurrency } from "@/types/utils";

const VettingPlanList = () => {
  const {
    vettingPlans,
    fetching,
    loading,
    getVettingPlans,
    deleteVettingPlan,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
    success,
    setSuccess,
  } = useVettingPlans();

  const router = useRouter();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<VettingPlanModel | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    getVettingPlans();
  }, [getVettingPlans]);

  useEffect(() => {
    if (success) {
      getVettingPlans();
      setSuccess(false);
      setShowCreateModal(false);
      setShowUpdateModal(false);
    }
  }, [success, getVettingPlans, setSuccess]);

  const handleEdit = (plan: VettingPlanModel) => {
    setSelectedPlan(plan);
    setShowUpdateModal(true);
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (deleteId == null) return;
    await deleteVettingPlan(deleteId);
    setShowConfirm(false);
    setDeleteId(null);
  };

  const handlePriceFilter = (value: string | number) => {
    const val = String(value);
    setFilter((prev) => {
      const base = { ...(prev || {}) };
      if (!val) {
        delete base.minPrice;
        delete base.maxPrice;
        if (Object.keys(base).length === 0) return undefined;
        return base;
      }
      if (val === "LOW") {
        base.minPrice = 0;
        base.maxPrice = 100000;
      } else if (val === "MEDIUM") {
        base.minPrice = 100001;
        base.maxPrice = 250000;
      } else {
        base.minPrice = 250001;
        delete base.maxPrice;
      }
      return base;
    });
    setCurrentPage(0);
    getVettingPlans();
  };

  const handleTypeFilter = (value: string | number) => {
    const val = String(value);
    setFilter(val ? { ...filter, type: val } : undefined);
    setCurrentPage(0);
    getVettingPlans();
  };

  return (
    <Row>
      <CreateVettingPlanModal
        show={showCreateModal}
        onHide={() => setShowCreateModal(false)}
        onSuccess={() => getVettingPlans()}
      />

      <UpdateVettingPlanModal
        show={showUpdateModal}
        plan={selectedPlan}
        onHide={() => {
          setShowUpdateModal(false);
          setSelectedPlan(null);
        }}
        onSuccess={() => getVettingPlans()}
      />

      <ConfirmModal
        show={showConfirm}
        title="Delete Vetting Plan"
        message="Are you sure you want to delete this vetting plan?"
        loading={loading}
        onConfirm={confirmDelete}
        onCancel={() => {
          setShowConfirm(false);
          setDeleteId(null);
        }}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">Vetting Plans</CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search plans..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => getVettingPlans()}
              />

              <FilterButton
                title="Price Range"
                options={[
                  { label: "All", value: "" },
                  { label: "Low (<100k)", value: "LOW" },
                  { label: "Medium (100k-250k)", value: "MEDIUM" },
                  { label: "High (>250k)", value: "HIGH" },
                ]}
                onSelect={handlePriceFilter}
              />

              <FilterButton
                title="Plan Type"
                options={[
                  { label: "All", value: "" },
                  { label: "Standard", value: "STANDARD" },
                  { label: "Express", value: "EXPRESS" },
                  { label: "Premium", value: "PREMIUM" },
                ]}
                onSelect={handleTypeFilter}
              />

              <ButtonGroup aria-label="View mode">
                <Button
                  size="sm"
                  variant="light"
                  className={viewMode === "list" ? "btn-view-mode-list" : ""}
                  onClick={() => setViewMode("list")}
                >
                  List
                </Button>
                <Button
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  style={viewMode === "grid" ? { backgroundColor: "#003380", borderColor: "#003380", color: "#fff" } : {}}
                >
                  Grid
                </Button>
              </ButtonGroup>

              <Button
                size="sm"
                onClick={() => setShowCreateModal(true)}
                style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#002966"; e.currentTarget.style.borderColor = "#002966"; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#003380"; e.currentTarget.style.borderColor = "#003380"; }}
              >
                <IconifyIcon icon="bx:plus" className="me-1" /> Create Plan
              </Button>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && (viewMode === "grid" ? <VettingPlanCardShimmer /> : <VettingPlanTableShimmer />)}

          {!fetching && vettingPlans.length === 0 && (
            <EmptyState title="Vetting Plans" message="No vetting plans found" />
          )}

          {!fetching && vettingPlans.length > 0 && (
            <>
              {viewMode === "grid" ? (
                <div className="row g-3">
                  {vettingPlans.map((plan) => (
                    <div key={plan.id} className="col-md-6 col-xl-4 d-flex">
                      <VettingPlanCard
                        plan={plan}
                        onView={() => router.push(`/vetting-plans/${plan.id}`)}
                        onEdit={handleEdit}
                        onViewRequests={() => router.push(`/vetting-requests?vettingId=${plan.id}`)}
                        onDelete={handleDelete}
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
                          <th>ID</th>
                          <th>Title</th>
                          <th>Price</th>
                          <th>Duration</th>
                          <th>Note</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vettingPlans.map((plan) => (
                          <tr key={plan.id}>
                            <td className="fw-medium">#{plan.id}</td>
                            <td>{plan.title}</td>
                            <td>{formatCurrency(Number(plan.price))}</td>
                            <td>{plan.durationHours} hrs</td>
                            <td>{plan.note || "-"}</td>
                            <td>
                              <div className="d-flex gap-2">
                                <Button
                                  variant="light"
                                  size="sm"
                                  onClick={() => router.push(`/vetting-plans/${plan.id}`)}
                                >
                                  <IconifyIcon icon="bx:show" />
                                </Button>
                                <Button
                                  variant="soft-primary"
                                  size="sm"
                                  onClick={() => handleEdit(plan)}
                                >
                                  <IconifyIcon icon="bx:pen" />
                                </Button>
                                <Button
                                  variant="soft-danger"
                                  size="sm"
                                  onClick={() => handleDelete(plan.id)}
                                >
                                  <IconifyIcon icon="bx:trash" />
                                </Button>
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

          {!fetching && vettingPlans.length > 0 && totalPages > 1 && (
            <div className="mt-3">
              <Pagination
                currentPage={currentPage + 1}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page - 1);
                  getVettingPlans();
                }}
              />
            </div>
          )}
        </div>
      </Col>
    </Row>
  );
};

export default VettingPlanList;

