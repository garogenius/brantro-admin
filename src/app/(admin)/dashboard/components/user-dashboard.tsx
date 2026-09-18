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
import { useEffect, useState, useMemo } from "react";
import useWallet from "@/hooks/useWallet";
import useAdCampaigns from "@/hooks/useAdCampaigns";
import useAdSlots from "@/hooks/useAdSlots";
import useUsers from "@/hooks/useUsers";
import { formatCurrency } from "@/types/utils";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import WalletStatsShimmer from "../../wallet/content/components/WalletStatsShimmer";
import { useAuthStore } from "@/store/auth.store";
import useProfile from "@/hooks/useProfile";
import ManagerAssignment from "../../profile/settings/components/ManagerAssignment";

const UserDashboard = () => {
  const authenticatedUser = useAuthStore((state) => state.user);
  const isManager = authenticatedUser?.role === "TALENT_MANAGER";
  const userId = authenticatedUser?.id || 1;

  const { wallet, transactions, fetching: fetchingWallet, getWallet, getTransactions } = useWallet();
  const { adCampaigns, getMyCampaigns } = useAdCampaigns();
  const { adSlots, getAdSlots } = useAdSlots({ userId });
  const { users, getUsers } = useUsers();
  
  const { user: fullUser, getProfile } = useProfile();

  useEffect(() => {
    getWallet(userId);
    getTransactions();
    getMyCampaigns();
    getAdSlots();
    if (userId) {
      getProfile(userId);
    }
    if (isManager) {
      getUsers();
    }
  }, [getWallet, getTransactions, getMyCampaigns, getAdSlots, getProfile, getUsers, userId, isManager]);

  // Derived Stats
  const totalOrders = adCampaigns.length;
  const totalSlots = adSlots.length;
  
  const managedArtists = users.filter(u => u.role === "ARTIST").length;
  const managedInfluencers = users.filter(u => u.role === "INFLUENCER").length;

  // Prepare chart data - group by month
  const chartData = useMemo(() => {
    const monthlyData: { [key: string]: { credit: number; debit: number } } = {};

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
    const last6Months = sortedMonths.length > 0 ? sortedMonths.slice(-6) : [];

    const creditData = last6Months.map((month) => monthlyData[month]?.credit || 0);
    const debitData = last6Months.map((month) => monthlyData[month]?.debit || 0);

    const monthLabels = last6Months.map((month) => {
      const [year, monthNum] = month.split("-");
      const date = new Date(parseInt(year), parseInt(monthNum) - 1);
      return date.toLocaleDateString("en-US", { month: "short" });
    });

    return { creditData, debitData, monthLabels };
  }, [transactions]);

  const chartOptions: ApexOptions = {
    series: [
      { name: "Credit", data: chartData.creditData },
      { name: "Debit", data: chartData.debitData },
    ],
    chart: { type: "area", height: 350, toolbar: { show: false } },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    xaxis: { categories: chartData.monthLabels },
    yaxis: { labels: { formatter: (val) => formatCurrency(val) } },
    colors: ["#001d55", "#fc712a"],
    fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 100] } },
    legend: { position: "bottom" },
  };

  return (
    <>
      <Row className="mb-4 align-items-end">
        <Col>
          <h2 className="text-primary fw-bold mb-1">Executive Dashboard</h2>
          <p className="text-muted mb-0">Real-time performance metrics and overview.</p>
        </Col>
        <Col xs="auto">
          {fullUser && !isManager && fullUser.role !== "CREATOR" && fullUser.role !== "UGC_CREATOR" && (
            <ManagerAssignment user={fullUser} asModal={true} />
          )}
        </Col>
      </Row>

      {fetchingWallet ? (
        <WalletStatsShimmer count={4} lg={3} />
      ) : (
        <Row className="g-3 mb-4">
          {isManager && (
            <>
              <Col md={6} xl={isManager ? 2 : 3}>
                <Card className="border-0 shadow-sm h-100 overflow-hidden group hover-shadow transition-all">
                  <CardBody className="p-4 position-relative">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <span className="text-muted fw-medium small text-uppercase tracking-wider">Total Artists</span>
                      <div className="bg-primary-subtle text-primary px-2 py-1 rounded-pill small">
                        <IconifyIcon icon="solar:trending-up-bold-duotone" className="me-1" />+12%
                      </div>
                    </div>
                    <h3 className="text-primary fw-bold display-6 mb-1">{managedArtists || 0}</h3>
                    <small className="text-muted text-uppercase" style={{ fontSize: "10px" }}>Active this month</small>
                    <IconifyIcon icon="solar:user-bold-duotone" className="position-absolute opacity-10 text-primary" style={{ right: "-10px", bottom: "-10px", fontSize: "80px" }} />
                  </CardBody>
                </Card>
              </Col>
              <Col md={6} xl={isManager ? 2 : 3}>
                <Card className="border-0 shadow-sm h-100 overflow-hidden group hover-shadow transition-all">
                  <CardBody className="p-4 position-relative">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <span className="text-muted fw-medium small text-uppercase tracking-wider">Influencers</span>
                      <div className="bg-success-subtle text-success px-2 py-1 rounded-pill small">
                        <IconifyIcon icon="solar:trending-up-bold-duotone" className="me-1" />+8%
                      </div>
                    </div>
                    <h3 className="text-success fw-bold display-6 mb-1">{managedInfluencers || 0}</h3>
                    <small className="text-muted text-uppercase" style={{ fontSize: "10px" }}>Verified Profiles</small>
                    <IconifyIcon icon="solar:star-bold-duotone" className="position-absolute opacity-10 text-success" style={{ right: "-10px", bottom: "-10px", fontSize: "80px" }} />
                  </CardBody>
                </Card>
              </Col>
            </>
          )}

          <Col md={6} xl={isManager ? 3 : 4}>
            <Card className="border-0 shadow-sm h-100 overflow-hidden group hover-shadow transition-all">
              <CardBody className="p-4 position-relative">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span className="text-muted fw-medium small text-uppercase tracking-wider">Total Orders</span>
                  <div className="bg-info-subtle text-info px-2 py-1 rounded-pill small">
                    <IconifyIcon icon="solar:cart-large-2-bold-duotone" className="me-1" />{totalOrders}
                  </div>
                </div>
                <h3 className="text-info fw-bold display-6 mb-1">{totalOrders}</h3>
                <small className="text-muted text-uppercase" style={{ fontSize: "10px" }}>Gross platform volume</small>
                <IconifyIcon icon="solar:cart-large-2-bold-duotone" className="position-absolute opacity-10 text-info" style={{ right: "-10px", bottom: "-10px", fontSize: "80px" }} />
              </CardBody>
            </Card>
          </Col>

          <Col md={6} xl={isManager ? 2 : 4}>
            <Card className="border-0 shadow-sm h-100 overflow-hidden group hover-shadow transition-all">
              <CardBody className="p-4 position-relative">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span className="text-muted fw-medium small text-uppercase tracking-wider">Ad Slots</span>
                  <div className="bg-warning-subtle text-warning px-2 py-1 rounded-pill small">
                    <IconifyIcon icon="solar:layers-bold-duotone" className="me-1" />Active
                  </div>
                </div>
                <h3 className="text-warning fw-bold display-6 mb-1">{totalSlots}</h3>
                <small className="text-muted text-uppercase" style={{ fontSize: "10px" }}>Inventory utilization</small>
                <IconifyIcon icon="solar:layers-bold-duotone" className="position-absolute opacity-10 text-warning" style={{ right: "-10px", bottom: "-10px", fontSize: "80px" }} />
              </CardBody>
            </Card>
          </Col>

          <Col md={12} xl={isManager ? 3 : 4}>
            <Card className="border-0 shadow-sm h-100 overflow-hidden group hover-shadow transition-all">
              <CardBody className="p-4 position-relative">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span className="text-muted fw-medium small text-uppercase tracking-wider">Account Balance</span>
                  <div className="bg-primary-subtle text-primary px-2 py-1 rounded-pill small">
                    <IconifyIcon icon="solar:verified-check-bold-duotone" className="me-1" />Verified
                  </div>
                </div>
                <h3 className="text-primary fw-bold display-6 mb-1">{formatCurrency(wallet?.balance || 0)}</h3>
                <small className="text-muted text-uppercase" style={{ fontSize: "10px" }}>Settled Funds</small>
                <IconifyIcon icon="solar:wallet-money-bold-duotone" className="position-absolute opacity-10 text-primary" style={{ right: "-10px", bottom: "-10px", fontSize: "80px" }} />
              </CardBody>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="g-4 mb-4">
        {/* Charts */}
        <Col xl={6}>
          <Card className="border-0 shadow-sm h-100">
            <CardHeader className="bg-transparent border-0 pt-4 pb-0">
              <CardTitle as="h5" className="mb-0 text-primary">Orders & Growth Trends</CardTitle>
              <p className="text-muted small mb-0">Comparative analysis of monthly acquisition</p>
            </CardHeader>
            <CardBody>
              {transactions.length > 0 ? (
                <div dir="ltr">
                  <ReactApexChart options={chartOptions} series={chartOptions.series} type="area" height={300} />
                </div>
              ) : (
                <EmptyState title="No Data" message="Not enough data for chart" />
              )}
            </CardBody>
          </Card>
        </Col>

        <Col xl={6}>
          <Card className="border-0 shadow-sm h-100 overflow-hidden mb-0">
            <CardHeader className="bg-light-subtle d-flex justify-content-between align-items-center py-3">
              <CardTitle as="h5" className="mb-0 text-primary">Recent Ad Slot Transactions</CardTitle>
              <a href="/ad-campaigns" className="text-primary small fw-medium text-decoration-none">View All</a>
            </CardHeader>
            <CardBody className="p-0">
              <div className="table-responsive">
                <Table className="align-middle mb-0 table-hover">
                  <thead className="bg-light text-muted small text-uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Campaign Name</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Created Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adCampaigns.slice(0, 5).map((campaign) => (
                      <tr key={campaign.id} className="hover-bg-light">
                        <td className="py-3 px-4 fw-bold text-primary">{campaign.reference || `Campaign #${campaign.id}`}</td>
                        <td className="py-3 px-4">
                          <Badge bg={campaign.status === "ACTIVE" ? "success" : "secondary"} className="rounded-pill px-3">
                            {campaign.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 fw-medium text-dark">{formatCurrency(Number(campaign.amount) || 0)}</td>
                        <td className="py-3 px-4 text-muted">
                          {campaign.createdAt ? new Date(campaign.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "-"}
                        </td>
                      </tr>
                    ))}
                    {adCampaigns.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center py-5 text-muted">No recent transactions found</td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default UserDashboard;
