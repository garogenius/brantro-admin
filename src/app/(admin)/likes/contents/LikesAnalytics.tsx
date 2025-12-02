"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Row, Col, Card, CardHeader, CardTitle, Button, Form, Table, Badge } from "react-bootstrap";
import Pagination from "@/components/Pagination";
import useLikes from "@/hooks/useLikes";

const targetTypeOptions = [
  { value: "TEMPLATE", label: "Template" },
  { value: "LOCATION", label: "Location" },
  { value: "USER", label: "User" },
  { value: "DESIGNER", label: "Designer" },
  { value: "HOST", label: "Host" },
] as const;

const LikesAnalytics: React.FC = () => {
  const {
    // data
    analyticsCount,
    userStats,
    likes,
    // state
    fetching,
    currentPage,
    totalPages,
    size,
    // filters
    targetType,
    setTargetType,
    targetId,
    setTargetId,
    // actions
    getAnalytics,
    getUserStats,
    getLikesByTarget,
    setCurrentPage,
    setSize,
  } = useLikes();

  // initial load: user stats only
  useEffect(() => {
    getUserStats();
  }, [getUserStats]);

  const handleLoad = async () => {
    await getAnalytics();
    await getLikesByTarget({ page: 0 });
  };

  const handlePageChange = async (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page - 1);
    await getLikesByTarget({ page: page - 1 });
  };

  const stats = useMemo(() => ({
    total: userStats?.totalLikes ?? 0,
    template: userStats?.templateLikes ?? 0,
    location: userStats?.locationLikes ?? 0,
    user: userStats?.userLikes ?? 0,
    designer: userStats?.designerLikes ?? 0,
    host: userStats?.hostLikes ?? 0,
  }), [userStats]);

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">Likes Analytics</CardTitle>

              <div className="d-flex flex-wrap gap-2 align-items-end">
                <Form.Group controlId="targetType">
                  <Form.Label className="small mb-1">Target Type</Form.Label>
                  <Form.Select size="sm" value={targetType} onChange={(e) => setTargetType(e.target.value as any)}>
                    {targetTypeOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group controlId="targetId">
                  <Form.Label className="small mb-1">Target ID</Form.Label>
                  <Form.Control size="sm" type="number" placeholder="e.g. 4" value={targetId as any}
                    onChange={(e) => setTargetId(e.target.value ? Number(e.target.value) : "")}
                  />
                </Form.Group>

                <Form.Group controlId="pageSize">
                  <Form.Label className="small mb-1">Page Size</Form.Label>
                  <Form.Select size="sm" value={size} onChange={(e) => setSize(Number(e.target.value))}>
                    {[10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
                  </Form.Select>
                </Form.Group>

                <Button size="sm" variant="primary" onClick={handleLoad} disabled={fetching}>
                  Load
                </Button>
              </div>
            </CardHeader>
          </Card>
        </Col>
      </Row>

      <Row className="g-3">
        <Col md={6} lg={3}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small">Total Likes (All)</div>
              <div className="fs-4 fw-semibold">{stats.total}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small">Current Target Count</div>
              <div className="fs-4 fw-semibold">{analyticsCount ?? 0}</div>
              <div className="small text-muted">{targetType}{typeof targetId === 'number' ? ` #${targetId}` : ''}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small">Template Likes</div>
              <div className="fs-4 fw-semibold">{stats.template}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small">Location Likes</div>
              <div className="fs-4 fw-semibold">{stats.location}</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-3 mt-1">
        <Col md={6} lg={3}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small">User Likes</div>
              <div className="fs-4 fw-semibold">{stats.user}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small">Designer Likes</div>
              <div className="fs-4 fw-semibold">{stats.designer}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <div className="text-muted small">Host Likes</div>
              <div className="fs-4 fw-semibold">{stats.host}</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col xl={12}>
          <Card className="border-0 shadow-sm">
            <CardHeader className="d-flex justify-content-between align-items-center">
              <CardTitle as="h5" className="mb-0">Likes By Target</CardTitle>
            </CardHeader>
            <div className="table-responsive">
              <Table className="mb-0 align-middle">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User ID</th>
                    <th>Target</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {likes.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center text-muted py-4">No likes for selected target</td>
                    </tr>
                  )}
                  {likes.map((l, idx) => (
                    <tr key={l.id}>
                      <td>{idx + 1 + currentPage * size}</td>
                      <td>{l.userId}</td>
                      <td>
                        <Badge bg="light" text="dark" className="border me-1">{l.targetType}</Badge>
                        #{l.targetId}
                      </td>
                      <td>{l.createdAt ? new Date(l.createdAt).toLocaleString() : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
            {totalPages > 1 && (
              <Pagination currentPage={currentPage + 1} totalPages={totalPages} onPageChange={handlePageChange} />
            )}
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default LikesAnalytics;
