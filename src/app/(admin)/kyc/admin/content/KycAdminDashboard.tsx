"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Button, Table, Badge, Modal, Form } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Pagination from "@/components/Pagination";
import SearchInput from "@/components/SearchInput";
import FilterButton from "@/components/FilterButton";
import FilterSummary from "@/components/FilterSummary";
import EmptyState from "@/components/EmptyState";
import ConfirmModal from "@/components/ConfirmModal";
import Spinner from "@/components/Spinner";
import StatCard from "@/components/StatCard";
import { useAuthStore } from "@/store/auth.store";
import { toast } from "react-toastify";
import { KycAPI } from "@/lib/api/kyc.api";
import type { AdminKycRecord, AdminKycStats } from "@/types/kyc.model";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { kycOverrideSchema, KycOverrideSchemaType } from "@/lib/validators/kyc.schema";

const STATUS_FILTERS = [
  { label: "All", value: "" },
  { label: "Pending", value: "PENDING" },
  { label: "Verified", value: "VERIFIED" },
  { label: "Rejected", value: "REJECTED" },
];

const OVERRIDE_STATUSES = ["VERIFIED", "REJECTED", "PENDING"];

const KycAdminDashboard = () => {
  const authenticatedUser = useAuthStore((state) => state.user);
  const isAdmin =
    authenticatedUser?.role === "ADMIN" || authenticatedUser?.role === "SUPER_ADMIN";

  const [stats, setStats] = useState<AdminKycStats | null>(null);
  const [records, setRecords] = useState<AdminKycRecord[]>([]);
  const [fetching, setFetching] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Record<string, any> | undefined>(undefined);

  const [showOverrideModal, setShowOverrideModal] = useState(false);
  const [overrideTarget, setOverrideTarget] = useState<AdminKycRecord | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const overrideForm = useForm<KycOverrideSchemaType>({
    resolver: zodResolver(kycOverrideSchema),
    defaultValues: {
      status: "VERIFIED",
      remark: "",
    },
  });

  const getStatusBadge = (status?: string) => {
    if (!status) return <Badge bg="secondary">N/A</Badge>;
    if (status === "VERIFIED") return <Badge bg="success">VERIFIED</Badge>;
    if (status === "PENDING") return <Badge style={{ backgroundColor: "#003380", color: "#fff" }}>PENDING</Badge>;
    if (status === "REJECTED") return <Badge bg="danger">REJECTED</Badge>;
    return <Badge bg="secondary">{status}</Badge>;
  };

  const fetchStats = async () => {
    try {
      const res = await KycAPI.adminStats();
      if (res?.success) setStats(res.payload as any);
    } catch (err: any) {
      toast.error(err.message || "Unable to load stats");
    }
  };

  const fetchList = async () => {
    try {
      setFetching(true);
      const res = await KycAPI.adminList({
        page: currentPage,
        size: 20,
        q: search || undefined,
        filter,
      });
      if (res?.success) {
        const payload = res.payload as any;
        setRecords(payload?.page || []);
        setTotalPages(payload?.totalPages || 1);
      }
    } catch (err: any) {
      toast.error(err.message || "Unable to load KYC records");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    fetchStats();
    fetchList();
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    fetchList();
  }, [currentPage]);

  const openOverride = (record: AdminKycRecord) => {
    setOverrideTarget(record);
    overrideForm.reset({
      status: record.status || "VERIFIED",
      remark: "",
    });
    setShowOverrideModal(true);
  };

  const closeOverride = () => {
    setShowOverrideModal(false);
    setOverrideTarget(null);
    overrideForm.reset({ status: "VERIFIED", remark: "" });
  };

  const submitOverride = overrideForm.handleSubmit(async (values) => {
    if (!overrideTarget) return;
    try {
      setLoading(true);
      const res = await KycAPI.adminOverride(overrideTarget.id, values);
      if (res?.success) {
        toast.success(res.message || "KYC overridden");
        closeOverride();
        await fetchStats();
        await fetchList();
      } else {
        toast.error(res.message || "Unable to override KYC");
      }
    } catch (err: any) {
      toast.error(err.message || "Unable to override KYC");
    } finally {
      setLoading(false);
    }
  });

  if (!isAdmin) {
    return (
      <Card>
        <CardBody className="text-center py-5">
          <p className="mb-0">Access denied</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <>
      <Row className="g-2">
        <Col md={3}>
          <StatCard title="Total" value={Number((stats as any)?.total ?? 0)} icon="solar:document-bold-duotone" />
        </Col>
        <Col md={3}>
          <StatCard title="Verified" value={Number((stats as any)?.verified ?? 0)} icon="solar:check-circle-bold-duotone" />
        </Col>
        <Col md={3}>
          <StatCard title="Pending" value={Number((stats as any)?.pending ?? 0)} icon="solar:clock-circle-bold-duotone" />
        </Col>
        <Col md={3}>
          <StatCard title="Rejected" value={Number((stats as any)?.rejected ?? 0)} icon="solar:close-circle-bold-duotone" />
        </Col>
      </Row>

      <Row className="mt-3">
        <Col lg={12}>
          <Card className="border-0 shadow-sm mb-0">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">All KYC Records</CardTitle>
              <div className="d-flex flex-wrap gap-2">
                <SearchInput
                  placeholder="Search..."
                  value={search}
                  onChange={(val) => {
                    setSearch(val);
                    setCurrentPage(0);
                  }}
                  onSearch={() => fetchList()}
                />
                <FilterButton
                  title="Status"
                  options={STATUS_FILTERS}
                  onSelect={(v) => {
                    const val = v.toString();
                    setFilter(val ? { status: val } : undefined);
                    setCurrentPage(0);
                    fetchList();
                  }}
                />
                <Button variant="light" size="sm" onClick={() => { fetchStats(); fetchList(); }} disabled={fetching}>
                  <IconifyIcon icon="bx:refresh" />
                </Button>
              </div>
            </CardHeader>
          </Card>
          <FilterSummary filter={filter as any} />

          <div className="mt-3">
            {fetching && (
              <div className="text-center py-4">
                <Spinner />
              </div>
            )}

            {!fetching && records.length === 0 && (
              <EmptyState title="KYC Records" message="No records found" />
            )}

            {!fetching && records.length > 0 && (
              <Card className="shadow-sm">
                <div className="table-responsive">
                  <Table className="align-middle mb-0 table-hover table-centered">
                    <thead className="bg-light-subtle">
                      <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Document</th>
                        <th>Status</th>
                        <th>Created At</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.map((r) => (
                        <tr key={r.id}>
                          <td className="fw-medium">#{r.id}</td>
                          <td>
                            <div className="fw-medium">{r.user?.name || "-"}</div>
                            <small className="text-muted">{r.user?.emailAddress || "-"}</small>
                          </td>
                          <td>
                            <div className="fw-medium">{r.documentType || "-"}</div>
                            <small className="text-muted">{r.documentNumber || "-"}</small>
                          </td>
                          <td>{getStatusBadge(r.status)}</td>
                          <td>{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : "-"}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <Button
                                size="sm"
                                variant="soft-primary"
                                onClick={() => openOverride(r)}
                              >
                                Override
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

            {!fetching && records.length > 0 && totalPages > 1 && (
              <div className="mt-3">
                <Pagination
                  currentPage={currentPage + 1}
                  totalPages={totalPages}
                  onPageChange={(p) => {
                    setCurrentPage(p - 1);
                  }}
                />
              </div>
            )}
          </div>
        </Col>
      </Row>

      <Modal show={showOverrideModal} onHide={loading ? undefined : closeOverride} centered>
        <Form onSubmit={submitOverride}>
          <Modal.Header closeButton={!loading}>
            <Modal.Title className="fs-5">Override KYC</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select {...overrideForm.register("status")}>
                {OVERRIDE_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <TextAreaFormInput
              control={overrideForm.control}
              name="remark"
              label="Remark"
              rows={3}
            />
          </Modal.Body>
          <Modal.Footer className="justify-content-end">
            <Button variant="light" onClick={closeOverride} disabled={loading}>
              Cancel
            </Button>
            <Button
              variant="primary"
              type="button"
              disabled={loading}
              onClick={() => setShowConfirm(true)}
              style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
            >
              Continue
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <ConfirmModal
        show={showConfirm}
        title="Override KYC?"
        message="Are you sure you want to override this KYC record?"
        loading={loading}
        onCancel={() => setShowConfirm(false)}
        onConfirm={async () => {
          setShowConfirm(false);
          await submitOverride();
        }}
      />
    </>
  );
};

export default KycAdminDashboard;





