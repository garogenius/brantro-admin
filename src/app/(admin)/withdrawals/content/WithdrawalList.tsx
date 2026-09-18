"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Table, Badge, Button } from "react-bootstrap";
import useWithdrawals from "@/hooks/useWithdrawals";
import { useAuthStore } from "@/store/auth.store";
import { formatCurrency } from "@/types/utils";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import SearchInput from "@/components/SearchInput";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import MarkPaidModal from "./components/MarkPaidModal";
import RequestWithdrawalModal from "./components/RequestWithdrawalModal";
import { WithdrawalRequestModel } from "@/types/wallet.model";

const WithdrawalList = () => {
  const { user } = useAuthStore();
  const {
    requests,
    fetching,
    getRequests,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    accounts,
    listAccounts,
  } = useWithdrawals();

  const [showMarkPaidModal, setShowMarkPaidModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<WithdrawalRequestModel | null>(null);

  useEffect(() => {
    getRequests();
    listAccounts();
  }, [currentPage, search, getRequests, listAccounts]);

  const hasVerifiedDefaultAccount = accounts.some(acc => acc.isDefault && acc.status === 'VERIFIED');

  const handleMarkPaid = (request: WithdrawalRequestModel) => {
    setSelectedRequest(request);
    setShowMarkPaidModal(true);
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "PENDING":
        return <Badge bg="warning" className="text-dark">Pending</Badge>;
      case "PAID":
        return <Badge bg="success">Paid</Badge>;
      case "FAILED":
      case "REJECTED":
        return <Badge bg="danger">Failed</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Row>
      <MarkPaidModal
        show={showMarkPaidModal}
        onHide={() => setShowMarkPaidModal(false)}
        request={selectedRequest}
        onSuccess={() => getRequests()}
      />

      <RequestWithdrawalModal
        show={showRequestModal}
        onHide={() => setShowRequestModal(false)}
        onSuccess={() => getRequests()}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <CardTitle as="h4" className="mb-0">Withdrawal Requests</CardTitle>
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <SearchInput
                placeholder="Search requests..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => getRequests()}
              />
              {!(user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') && (
                <Button 
                  variant="primary" 
                  style={{ backgroundColor: '#003380', borderColor: '#003380' }}
                  onClick={() => setShowRequestModal(true)}
                  disabled={!hasVerifiedDefaultAccount}
                  title={!hasVerifiedDefaultAccount ? "You need a verified default account to request withdrawal." : ""}
                >
                  <IconifyIcon icon="bx:plus" className="me-1" /> Request Withdrawal
                </Button>
              )}
            </div>
          </CardHeader>
        </Card>

        <div className="mt-3">
          {fetching ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : requests.length === 0 ? (
            <EmptyState title="Withdrawal Requests" message="No withdrawal requests found" />
          ) : (
            <Card className="border-0 shadow-sm">
              <CardBody className="p-0">
                <div className="table-responsive">
                  <Table className="align-middle mb-0 table-hover">
                    <thead className="bg-light-subtle">
                      <tr>
                        <th>ID</th>
                        <th>User Account</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Payment Ref</th>
                        <th>Date</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requests.map((req) => (
                        <tr key={req.id}>
                          <td>#{req.id}</td>
                          <td>
                            {req.withdrawalAccount ? (
                              <div>
                                <div className="fw-semibold text-dark">{req.withdrawalAccount.accountName}</div>
                                <small className="text-muted">{req.withdrawalAccount.bankName} - {req.withdrawalAccount.accountNumber}</small>
                              </div>
                            ) : (
                              <span className="text-muted">N/A</span>
                            )}
                          </td>
                          <td className="fw-bold text-dark">{formatCurrency(req.amount)}</td>
                          <td>{getStatusBadge(req.status)}</td>
                          <td>
                            {req.paymentReference ? (
                              <code className="small bg-light-subtle px-2 py-1 rounded">{req.paymentReference}</code>
                            ) : (
                              <span className="text-muted">-</span>
                            )}
                          </td>
                          <td className="text-muted">
                            {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : "-"}
                          </td>
                          <td className="text-end">
                            {req.status === "PENDING" && (user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') && (
                              <Button
                                variant="outline-success"
                                size="sm"
                                onClick={() => handleMarkPaid(req)}
                              >
                                <IconifyIcon icon="solar:check-circle-bold-duotone" className="me-1" />
                                Mark as Paid
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </CardBody>
            </Card>
          )}

          {!fetching && requests.length > 0 && totalPages > 1 && (
            <div className="mt-4">
              <Pagination
                currentPage={currentPage + 1}
                totalPages={totalPages}
                onPageChange={(p) => setCurrentPage(p - 1)}
              />
            </div>
          )}
        </div>
      </Col>
    </Row>
  );
};

export default WithdrawalList;
