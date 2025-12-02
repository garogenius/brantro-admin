"use client";

import React, { useEffect } from "react";
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Form, Button, Badge } from "react-bootstrap";
import useReviews from "@/hooks/useReviews";
import IconifyIcon from "@/components/wrappers/IconifyIcon";

const TemplateReviews = ({ templateId }: { templateId: number }) => {
  const { reviews, analytics, fetching, currentPage, totalPages, size, search, setSearch, setCurrentPage, setSize, getByTarget } = useReviews();

  useEffect(() => {
    getByTarget({ targetType: "TEMPLATE", targetId: templateId, page: 0 });
  }, [templateId, getByTarget]);

  const handleSearch = async () => {
    await getByTarget({ targetType: "TEMPLATE", targetId: templateId, page: 0, q: search });
  };

  const handlePageChange = async (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page - 1);
    await getByTarget({ targetType: "TEMPLATE", targetId: templateId, page: page - 1, q: search });
  };

  return (
    <Col lg={12} className="mt-3">
      <Card className="border-0 shadow-sm">
        <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <CardTitle as={'h4'} className="mb-0">Reviews</CardTitle>
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <Form.Control size="sm" placeholder="Search reviews..." style={{ width: 260 }} value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(0); }} />
            <Button size="sm" variant="primary" onClick={handleSearch}>Search</Button>
            <Form.Select size="sm" value={size} onChange={(e) => setSize(Number(e.target.value))}>
              {[10, 20, 50].map(n => <option key={n} value={n}>{n} / page</option>)}
            </Form.Select>
          </div>
        </CardHeader>
        <CardBody>
          {/* Summary */}
          <Row className="mb-3 g-2">
            <Col md={4}>
              <div className="border rounded p-3 h-100">
                <div className="d-flex align-items-center gap-2">
                  <ul className="d-flex text-warning m-0 fs-20 list-unstyled">
                    {Array.from({ length: 5 }).map((_, index) => {
                      const avg = Number(analytics?.averageRating ?? 0);
                      const full = index + 1 <= Math.floor(avg);
                      const half = !full && index < avg;
                      return (
                        <li key={index}>
                          <IconifyIcon icon={full ? 'bxs:star' : half ? 'bxs:star-half' : 'bx:star'} />
                        </li>
                      );
                    })}
                  </ul>
                  <span className="fw-semibold fs-5">{Number(analytics?.averageRating ?? 0).toFixed(1)}</span>
                  <span className="text-muted">({analytics?.totalReviews ?? 0} reviews)</span>
                </div>
                <div className="mt-2 small text-muted d-flex flex-column gap-1">
                  <div>5 stars: {analytics?.fiveStar ?? 0}</div>
                  <div>4 stars: {analytics?.fourStar ?? 0}</div>
                  <div>3 stars: {analytics?.threeStar ?? 0}</div>
                  <div>2 stars: {analytics?.twoStar ?? 0}</div>
                  <div>1 star: {analytics?.oneStar ?? 0}</div>
                </div>
              </div>
            </Col>
          </Row>

          {/* List */}
          <div className="table-responsive">
            <table className="table align-middle mb-0 table-hover table-centered">
              <thead className="bg-light-subtle">
                <tr>
                  <th>User</th>
                  <th>Rating</th>
                  <th>Title</th>
                  <th>Comment</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {reviews.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">No reviews</td>
                  </tr>
                )}
                {reviews.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <span className="avatar-sm rounded-circle d-inline-flex align-items-center justify-content-center bg-light-subtle">
                          <IconifyIcon icon="solar:user-bold-duotone" className="text-muted" />
                        </span>
                        <div className="d-flex flex-column">
                          <span className="fw-medium">{r.user?.name || r.user?.emailAddress || r.userId || '—'}</span>
                          {r.user?.emailAddress && <span className="small text-muted">{r.user.emailAddress}</span>}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <IconifyIcon key={i} icon={i < Math.round(Number(r.rating ?? 0)) ? 'bxs:star' : 'bx:star'} className={i < Math.round(Number(r.rating ?? 0)) ? 'text-warning' : 'text-muted'} />
                        ))}
                        <span className="small text-muted ms-1">{Number(r.rating ?? 0).toFixed(1)}</span>
                      </div>
                    </td>
                    <td>{r.title || '—'}</td>
                    <td style={{ maxWidth: 420 }}>
                      <div className="text-truncate" title={r.comment || ''}>{r.comment || '—'}</div>
                    </td>
                    <td>{r.createdAt ? new Date(r.createdAt).toLocaleString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-end mt-3">
              <nav>
                <ul className="pagination pagination-sm mb-0">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <li key={i} className={`page-item ${i + 1 === currentPage + 1 ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => handlePageChange(i + 1)}>{i + 1}</button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}
        </CardBody>
      </Card>
    </Col>
  );
};

export default TemplateReviews;
