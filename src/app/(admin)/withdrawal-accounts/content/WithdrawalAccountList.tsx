"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Table, Badge, Button, Dropdown } from "react-bootstrap";
import useWithdrawals from "@/hooks/useWithdrawals";
import { useAuthStore } from "@/store/auth.store";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import SearchInput from "@/components/SearchInput";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import ReviewAccountModal from "./components/ReviewAccountModal";
import AddWithdrawalAccountModal from "./components/AddWithdrawalAccountModal";
import { WithdrawalAccountModel } from "@/types/wallet.model";
import ConfirmModal from "@/components/ConfirmModal";

const WithdrawalAccountList = () => {
  const { user } = useAuthStore();
  const {
    accounts,
    fetching,
    searchAccounts,
    deactivateAccount,
    loading
  } = useWithdrawals();

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 1; // Assuming totalPages isn't provided or we only have simple pagination here

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showAddAccountModal, setShowAddAccountModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<WithdrawalAccountModel | null>(null);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);

  useEffect(() => {
    searchAccounts(search, currentPage);
  }, [currentPage, search, searchAccounts]);

  const handleReview = (account: WithdrawalAccountModel) => {
    setSelectedAccount(account);
    setShowReviewModal(true);
  };

  const handleDeactivate = (account: WithdrawalAccountModel) => {
    setSelectedAccount(account);
    setShowDeactivateModal(true);
  };

  const confirmDeactivate = async () => {
    if (selectedAccount) {
      await deactivateAccount(selectedAccount.id);
      searchAccounts(search, currentPage);
      setShowDeactivateModal(false);
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "PENDING":
        return <Badge bg="warning" className="text-dark">Pending</Badge>;
      case "APPROVED":
        return <Badge bg="success">Approved</Badge>;
      case "REJECTED":
        return <Badge bg="danger">Rejected</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Row>
      <ReviewAccountModal
        show={showReviewModal}
        onHide={() => setShowReviewModal(false)}
        account={selectedAccount}
        onSuccess={() => searchAccounts(search, currentPage)}
      />

      <ConfirmModal
        show={showDeactivateModal}
        title="Deactivate Account"
        message="Are you sure you want to deactivate this withdrawal account?"
        loading={loading}
        onConfirm={confirmDeactivate}
        onCancel={() => setShowDeactivateModal(false)}
      />

      <AddWithdrawalAccountModal
        show={showAddAccountModal}
        onHide={() => setShowAddAccountModal(false)}
        onSuccess={() => searchAccounts(search, currentPage)}
      />

      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <CardTitle as="h4" className="mb-0">Withdrawal Accounts</CardTitle>
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <SearchInput
                placeholder="Search accounts..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => searchAccounts(search, currentPage)}
              />
              {!(user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') && (
                <Button 
                  variant="primary" 
                  style={{ backgroundColor: '#003380', borderColor: '#003380' }}
                  onClick={() => setShowAddAccountModal(true)}
                >
                  <IconifyIcon icon="bx:plus" className="me-1" /> Add Account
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
          ) : accounts.length === 0 ? (
            <EmptyState title="Withdrawal Accounts" message="No accounts found" />
          ) : (
            <Card className="border-0 shadow-sm">
              <CardBody className="p-0">
                <div className="table-responsive">
                  <Table className="align-middle mb-0 table-hover">
                    <thead className="bg-light-subtle">
                      <tr>
                        <th>ID</th>
                        <th>User ID</th>
                        <th>Bank details</th>
                        <th>Default</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accounts.map((acc) => (
                        <tr key={acc.id}>
                          <td>#{acc.id}</td>
                          <td>{acc.userId}</td>
                          <td>
                            <div className="fw-semibold text-dark">{acc.accountName}</div>
                            <small className="text-muted">{acc.bankName} - {acc.accountNumber}</small>
                          </td>
                          <td>
                            {acc.isDefault ? (
                              <Badge bg="info">Default</Badge>
                            ) : (
                              <span className="text-muted">-</span>
                            )}
                          </td>
                          <td>{getStatusBadge(acc.status)}</td>
                          <td className="text-muted">
                            {acc.createdAt ? new Date(acc.createdAt).toLocaleDateString() : "-"}
                          </td>
                          <td className="text-end">
                            {(user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') ? (
                              <Dropdown align="end">
                                <Dropdown.Toggle as="button" className="btn btn-sm btn-light">
                                  <IconifyIcon icon="bx:dots-vertical-rounded" />
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                  <Dropdown.Item onClick={() => handleReview(acc)}>
                                    <IconifyIcon icon="bx:check-shield" className="me-2 text-primary" /> Review Account
                                  </Dropdown.Item>
                                  <Dropdown.Item onClick={() => handleDeactivate(acc)} className="text-danger">
                                    <IconifyIcon icon="bx:trash" className="me-2" /> Deactivate
                                  </Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                            ) : (
                              <span className="text-muted">-</span>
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

          {!fetching && accounts.length > 0 && totalPages > 1 && (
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

export default WithdrawalAccountList;
