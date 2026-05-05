"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Col,
  Row,
  Table,
  Badge,
} from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import SearchInput from "@/components/SearchInput";
import { useEffect, useState, useMemo } from "react";
import useWallet from "@/hooks/useWallet";
import { formatCurrency } from "@/types/utils";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import WalletStatsShimmer from "../../wallet/content/components/WalletStatsShimmer";
import TransactionDetailsModal from "../../wallet/content/components/TransactionDetailsModal";
import WalletTransactionTableShimmer from "../../wallet/content/components/WalletTransactionTableShimmer";

const AdminDashboard = () => {
  const {
    wallet,
    transactions,
    fetching,
    getWallet,
    getTransactions,
    getTransactionById,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    transaction,
  } = useWallet();

  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [userId] = useState(1); // Replace with actual user ID from auth

  useEffect(() => {
    getWallet(userId);
    getTransactions();
  }, [getWallet, getTransactions, userId]);

  const handleViewDetails = async (id: number) => {
    await getTransactionById(id);
    setShowDetailsModal(true);
  };

  const getTypeBadge = (type: string) => {
    return type === "CREDIT" ? (
      <Badge bg="success">Credit</Badge>
    ) : (
      <Badge bg="danger">Debit</Badge>
    );
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "PENDING":
        return (
          <Badge style={{ backgroundColor: "#003380", color: "#fff" }}>
            Pending
          </Badge>
        );
      case "COMPLETED":
        return <Badge bg="success">Completed</Badge>;
      case "FAILED":
        return <Badge bg="danger">Failed</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  // Calculate stats from transactions
  const stats = useMemo(() => {
    const totalCredits = transactions
      .filter((txn) => txn.type === "CREDIT")
      .reduce((sum, txn) => sum + Number(txn.amount), 0);

    const totalDebits = transactions
      .filter((txn) => txn.type === "DEBIT")
      .reduce((sum, txn) => sum + Number(txn.amount), 0);

    const totalTransactions = transactions.length;

    return { totalCredits, totalDebits, totalTransactions };
  }, [transactions]);

  // Prepare chart data - group by month
  const chartData = useMemo(() => {
    const monthlyData: { [key: string]: { credit: number; debit: number } } =
      {};

    transactions.forEach((txn) => {
      if (!txn.createdAt) return;
      const date = new Date(txn.createdAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { credit: 0, debit: 0 };
      }

      if (txn.type === "CREDIT") {
        monthlyData[monthKey].credit += Number(txn.amount);
      } else if (txn.type === "DEBIT") {
        monthlyData[monthKey].debit += Number(txn.amount);
      }
    });

    const sortedMonths = Object.keys(monthlyData).sort();
    const last6Months = sortedMonths.length > 0 ? sortedMonths.slice(-6) : []; // Get last 6 months

    const creditData = last6Months.map(
      (month) => monthlyData[month]?.credit || 0,
    );
    const debitData = last6Months.map(
      (month) => monthlyData[month]?.debit || 0,
    );

    const monthLabels = last6Months.map((month) => {
      const [year, monthNum] = month.split("-");
      const date = new Date(parseInt(year), parseInt(monthNum) - 1);
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    });

    return { creditData, debitData, monthLabels };
  }, [transactions]);

  const chartOptions: ApexOptions = {
    series: [
      {
        name: "Credit",
        data: chartData.creditData,
      },
      {
        name: "Debit",
        data: chartData.debitData,
      },
    ],
    chart: {
      type: "bar",
      height: 350,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: chartData.monthLabels,
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        formatter: function (val) {
          return formatCurrency(val);
        },
      },
    },
    fill: {
      opacity: 1,
    },
    colors: ["#22c55e", "#ef4444"], // Green for credit, red for debit
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "center",
      offsetY: 0,
    },
    tooltip: {
      y: {
        formatter: function (val) {
          return formatCurrency(val);
        },
      },
    },
    grid: {
      borderColor: "#f1f3fa",
      strokeDashArray: 3,
    },
  };

  return (
    <Row>
      <TransactionDetailsModal
        show={showDetailsModal}
        transaction={transaction}
        onHide={() => setShowDetailsModal(false)}
      />

      <Col lg={12}>
        {/* Stats Cards Row */}
        {fetching ? (
          <WalletStatsShimmer />
        ) : (
          <Row className="mb-4 g-2">
            {/* Wallet Balance Card */}
            <Col md={6} lg={3}>
              <Card className="border-0 shadow-sm overflow-hidden">
                <CardBody className="bg-primary text-white position-relative">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="flex-grow-1">
                      <p className="text-white-50 mb-1 small">Wallet Balance</p>
                      <h3 className="mb-0 fw-bold">
                        {wallet ? formatCurrency(wallet.balance) : "₦0.00"}
                      </h3>
                      <small className="text-white-50">
                        {wallet?.currency || "NGN"}
                      </small>
                    </div>
                    <div className="avatar-md bg-white bg-opacity-20 rounded flex-centered">
                      <IconifyIcon
                        icon="solar:wallet-bold-duotone"
                        className="fs-24 text-white"
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>

            {/* Total Credits Card */}
            <Col md={6} lg={3}>
              <Card className="border-0 shadow-sm overflow-hidden">
                <CardBody className="bg-success-subtle position-relative">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="flex-grow-1">
                      <p className="text-muted mb-1 small">Total Credits</p>
                      <h3 className="mb-0 fw-bold text-success">
                        {formatCurrency(stats.totalCredits)}
                      </h3>
                      <small className="text-muted">All time</small>
                    </div>
                    <div className="avatar-md bg-success bg-opacity-10 rounded flex-centered">
                      <IconifyIcon
                        icon="solar:arrow-down-bold-duotone"
                        className="fs-24 text-success"
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>

            {/* Total Debits Card */}
            <Col md={6} lg={3}>
              <Card className="border-0 shadow-sm overflow-hidden">
                <CardBody className="bg-danger-subtle position-relative">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="flex-grow-1">
                      <p className="text-muted mb-1 small">Total Debits</p>
                      <h3 className="mb-0 fw-bold text-danger">
                        {formatCurrency(stats.totalDebits)}
                      </h3>
                      <small className="text-muted">All time</small>
                    </div>
                    <div className="avatar-md bg-danger bg-opacity-10 rounded flex-centered">
                      <IconifyIcon
                        icon="solar:arrow-up-bold-duotone"
                        className="fs-24 text-danger"
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>

            {/* Total Transactions Card */}
            <Col md={6} lg={3}>
              <Card className="border-0 shadow-sm overflow-hidden">
                <CardBody className="bg-info-subtle position-relative">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="flex-grow-1">
                      <p className="text-muted mb-1 small">
                        Total Transactions
                      </p>
                      <h3 className="mb-0 fw-bold text-info">
                        {stats.totalTransactions}
                      </h3>
                      <small className="text-muted">All time</small>
                    </div>
                    <div className="avatar-md bg-info bg-opacity-10 rounded flex-centered">
                      <IconifyIcon
                        icon="solar:document-bold-duotone"
                        className="fs-24 text-info"
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>
        )}

        {/* Chart Card */}
        <Row className="mb-4">
          <Col lg={12}>
            <Card className="border-0 shadow-sm">
              <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                <CardTitle as="h4" className="mb-0">
                  Debit & Credit Overview
                </CardTitle>
                <small className="text-muted">Last 6 months</small>
              </CardHeader>
              <CardBody>
                {transactions.length > 0 ? (
                  <div dir="ltr">
                    <ReactApexChart
                      options={chartOptions}
                      series={chartOptions.series}
                      type="bar"
                      height={350}
                      className="apex-charts"
                    />
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <IconifyIcon
                      icon="solar:chart-bold-duotone"
                      className="fs-48 text-muted mb-3"
                    />
                    <p className="text-muted">
                      No transaction data available for chart
                    </p>
                  </div>
                )}
              </CardBody>
            </Card>
          </Col>
        </Row>

        {/* Transaction History Card */}
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              Transaction History
            </CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search transactions..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => getTransactions()}
              />
            </div>
          </CardHeader>

          <CardBody>
            <div className="mt-3">
              {fetching && <WalletTransactionTableShimmer />}

              {!fetching && transactions.length === 0 && (
                <EmptyState
                  title="Transactions"
                  message="No transactions found"
                />
              )}

              {!fetching && transactions.length > 0 && (
                <Card className="border-0 shadow-sm">
                  <CardBody className="p-0">
                    <div className="table-responsive">
                      <Table className="align-middle mb-0 table-hover">
                        <thead className="bg-light-subtle">
                          <tr>
                            <th className="fw-semibold">ID</th>
                            <th className="fw-semibold">Type</th>
                            <th className="fw-semibold">Amount</th>
                            <th className="fw-semibold">Reference</th>
                            <th className="fw-semibold">Date</th>
                            <th className="fw-semibold text-end">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.map((txn) => (
                            <tr key={txn.id}>
                              <td className="fw-medium">#{txn.id}</td>
                              <td>{getTypeBadge(txn.type)}</td>
                              <td>
                                <span
                                  className={`fw-semibold ${txn.type === "CREDIT" ? "text-success" : "text-danger"}`}
                                >
                                  {txn.type === "CREDIT" ? "+" : "-"}
                                  {formatCurrency(txn.amount)}
                                </span>
                              </td>
                              <td>
                                <code className="small bg-light-subtle px-2 py-1 rounded">
                                  {txn.reference}
                                </code>
                              </td>
                              <td className="text-muted">
                                {txn.createdAt
                                  ? new Date(txn.createdAt).toLocaleDateString(
                                      "en-US",
                                      {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                      },
                                    )
                                  : "-"}
                              </td>
                              <td className="text-end">
                                <button
                                  className="btn btn-sm btn-outline-primary"
                                  onClick={() => handleViewDetails(txn.id)}
                                >
                                  <IconifyIcon
                                    icon="bx:show"
                                    className="align-middle me-1"
                                  />
                                  View
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  </CardBody>
                </Card>
              )}

              {!fetching && transactions.length > 0 && totalPages > 1 && (
                <Pagination
                  currentPage={currentPage + 1}
                  totalPages={totalPages}
                  onPageChange={(p) => {
                    setCurrentPage(p - 1);
                    getTransactions();
                  }}
                />
              )}
            </div>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default AdminDashboard;
