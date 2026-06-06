"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Row, Col, Card, CardHeader, CardTitle, Button, ButtonGroup } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import SearchInput from "@/components/SearchInput";
import Pagination from "@/components/Pagination";
import useAnnouncements from "@/hooks/useAnnouncements";
import { Announcement } from "@/types/announcement.model";
import AnnouncementModal from "./components/AnnouncementModal";
import AnnouncementCard from "./components/AnnouncementCard";
import EmptyState from "@/components/EmptyState";
import AnnouncementViewModal from "./components/AnnouncementViewModal";
import { useAuthStore } from "@/store/auth.store";

const AnnouncementList: React.FC = () => {
  const {
    announcements,
    loading,
    fetching,
    getAnnouncements,
    deleteAnnouncement,
    control,
    reset,
    setValue,
    addAnnouncement,
    updateAnnouncement,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    success,
    setSuccess,
  } = useAnnouncements();
  const user = useAuthStore((s) => s.user);

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showView, setShowView] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => { getAnnouncements(); }, [getAnnouncements]);

  useEffect(() => {
    if (success) {
      setShowModal(false);
      getAnnouncements();
      setSuccess(false);
    }
  }, [success, getAnnouncements, setSuccess]);

  const handleAdd = () => {
    setEditing(null);
    reset({ title: "", description: "", audience: "USER", actionURL: "", actionText: "", category: "" });
    setShowModal(true);
  };

  const handleEdit = useCallback((a: Announcement) => {
    setEditing(a);
    reset({
      title: a.title || "",
      description: a.description || "",
      audience: (a as any).audience || "USER",
      actionURL: a.actionURL || "",
      actionText: a.actionText || "",
      category: a.category || "",
    });
    setShowModal(true);
  }, [reset]);

  const handleDelete = useCallback(async (a: Announcement) => {
    const confirmed = window.confirm(`Delete announcement \"${a.title}\"?`);
    if (!confirmed) return;
    await deleteAnnouncement(a.id);
  }, [deleteAnnouncement]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page - 1);
    getAnnouncements();
  };

  const isEmpty = !fetching && (!announcements || announcements.length === 0);

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">All Announcements</CardTitle>
              <div className="d-flex flex-wrap gap-2">
                <SearchInput
                  placeholder="Search announcements..."
                  value={search}
                  onChange={(val) => { setSearch(val); setCurrentPage(0); }}
                  onSearch={() => getAnnouncements()}
                />
                <ButtonGroup aria-label="View mode">
                  <Button
                    size="sm"
                    variant="light"
                    className={viewMode === 'list' ? 'btn-view-mode-list' : ''}
                    onClick={() => setViewMode('list')}
                  >
                    List
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    style={viewMode === 'grid' ? { backgroundColor: '#003380', borderColor: '#003380', color: '#fff' } : {}}
                  >
                    Grid
                  </Button>
                </ButtonGroup>
                {(user?.role === "ADMIN" || user?.role === "SUPER_ADMIN") && (
                  <Button 
                    size="sm" 
                    onClick={handleAdd}
                    style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                  >
                    <IconifyIcon icon="solar:add-square-bold-duotone" className="me-1" />
                    Add Announcement
                  </Button>
                )}
              </div>
            </CardHeader>
          </Card>

          {isEmpty && (
            <EmptyState
              title="No announcements yet"
              message="Create your first announcement to reach the right audience."
              action={(user?.role === "ADMIN" || user?.role === "SUPER_ADMIN") ? { label: "Add Announcement", onClick: handleAdd } : undefined}
            />
          )}

          {!fetching && !isEmpty && (
            <>
              {viewMode === 'grid' ? (
                <Row className="g-2">
                  {announcements.map((a, idx) => (
                    <Col key={a.id} xs={12} md={6} lg={4}>
                      <AnnouncementCard
                        announcement={a}
                        isAdmin={user?.role === "ADMIN" || user?.role === "SUPER_ADMIN"}
                        onEdit={() => handleEdit(a)}
                        onDelete={() => handleDelete(a)}
                        onView={() => { setActiveIndex(idx); setShowView(true); }}
                      />
                    </Col>
                  ))}
                </Row>
              ) : (
                <Card className="shadow-sm">
                  <div className="table-responsive">
                    <table className="table align-middle mb-0 table-hover table-centered">
                      <thead className="bg-light-subtle">
                        <tr>
                          <th>Title</th>
                          <th>Audience</th>
                          <th>Category</th>
                          <th>Created At</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {announcements.map((a, idx) => (
                          <tr key={a.id}>
                            <td className="fw-medium">{a.title}</td>
                            <td>{(a as any).audience}</td>
                            <td>{a.category || '-'}</td>
                            <td>{a.createdAt ? new Date(a.createdAt).toLocaleString() : '-'}</td>
                            <td>
                              <div className="d-flex gap-2">
                                <button className="btn btn-light btn-sm" onClick={() => { setActiveIndex(idx); setShowView(true); }}>View</button>
                                {(user?.role === "ADMIN" || user?.role === "SUPER_ADMIN") && (
                                  <>
                                    <button className="btn btn-soft-primary btn-sm" onClick={() => handleEdit(a)}>Update</button>
                                    <button className="btn btn-soft-danger btn-sm" onClick={() => handleDelete(a)}>Delete</button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}
            </>
          )}

          {!isEmpty && totalPages > 1 && (
            <Pagination currentPage={currentPage + 1} totalPages={totalPages} onPageChange={handlePageChange} />
          )}
        </Col>
      </Row>

      <AnnouncementModal
        show={showModal}
        isEditing={!!editing}
        onHide={() => setShowModal(false)}
        onSubmit={editing ? updateAnnouncement : addAnnouncement}
        loading={loading}
        control={control as any}
      />

      <AnnouncementViewModal
        show={showView}
        onHide={() => setShowView(false)}
        announcement={activeIndex != null ? announcements[activeIndex] : undefined}
      />
    </>
  );
};

export default AnnouncementList;
