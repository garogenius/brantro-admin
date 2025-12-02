"use client";

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, CardTitle, Col, Row, Button } from 'react-bootstrap'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import SearchInput from '@/components/SearchInput'
import ConfirmModal from '@/components/ConfirmModal'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import useComplaints from '@/hooks/useComplaints'
import ComplaintCard from './components/ComplaintCard'
import ComplaintCardShimmer from './components/ComplaintCardShimmer'
import ComplaintStatusModal from './components/ComplaintStatusModal'
import StatCard from '@/components/StatCard'
import FilterButton from '@/components/FilterButton'

const ComplaintList = () => {
  const {
    complaints,
    fetching,
    loading,
    getComplaints,
    changeStatus,
    deleteComplaint,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
    analytics,
  } = useComplaints()

  const router = useRouter()
  const [showConfirm, setShowConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [showStatus, setShowStatus] = useState(false)
  const [statusId, setStatusId] = useState<number | null>(null)

  useEffect(() => {
    getComplaints()
  }, [getComplaints])

  return (
    <Row>
      <ComplaintStatusModal
        show={showStatus}
        onClose={() => setShowStatus(false)}
        loading={loading}
        onSubmit={async ({ status, statusReason }) => {
          if (statusId != null) {
            await changeStatus(statusId, status, statusReason)
            setStatusId(null)
            getComplaints()
          }
        }}
      />

      <ConfirmModal
        show={showConfirm}
        title="Delete Complaint?"
        message="Are you sure you want to delete this complaint? This action cannot be undone."
        loading={loading}
        onConfirm={() => {
          if (deleteId != null) deleteComplaint(deleteId)
          setShowConfirm(false)
        }}
        onCancel={() => setShowConfirm(false)}
      />
      {analytics && (
        <div className="row g-3 mt-3">
          <div className="col-md-3">
            <StatCard title="Pending" value={analytics.pending ?? 0} icon="solar:clock-circle-bold-duotone" />
          </div>
          <div className="col-md-3">
            <StatCard title="In Progress" value={analytics.inProgress ?? 0} icon="solar:settings-bold-duotone" />
          </div>
          <div className="col-md-3">
            <StatCard title="Resolved" value={analytics.resolved ?? 0} icon="solar:check-circle-bold-duotone" />
          </div>
          <div className="col-md-3">
            <StatCard title="Declined" value={analytics.declined ?? 0} icon="solar:close-circle-bold-duotone" />
          </div>
        </div>
      )}
        <Col lg={12}>
          <Card className="border-0 shadow-sm mb-0">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">All Complaints</CardTitle>

              <div className="d-flex flex-wrap gap-2">
                <SearchInput
                  placeholder="Search complaints..."
                  value={search}
                  onChange={(val) => {
                    setSearch(val)
                    setCurrentPage(0)
                  }}
                  onSearch={() => getComplaints()}
                />
                <FilterButton
                  title="Status"
                  options={[
                    { label: 'All', value: '' },
                    { label: 'Pending', value: 'PENDING' },
                    { label: 'In Progress', value: 'INPROGRESS' },
                    { label: 'Resolved', value: 'RESOLVED' },
                    { label: 'Declined', value: 'DECLINED' },
                  ]}
                  onSelect={(v) => {
                    setFilter({ status: v.toString() })
                    setCurrentPage(0)
                    getComplaints()
                  }}
                />

              </div>
            </CardHeader>
          </Card>

          <div className="mt-3">
            {fetching && <ComplaintCardShimmer />}

            {!fetching && complaints.length === 0 && (
              <EmptyState title="Complaints" message="No complaints found" />
            )}

            {/* Match Category grid: 3 per row on lg */}
            <div className="row g-3">
              {complaints.map((item) => (
                <div key={item.id} className="col-12 col-md-6 col-lg-4">
                  <ComplaintCard
                    complaint={item as any}
                    onEdit={(id: number) => { setStatusId(id); setShowStatus(true); }}
                    onDelete={(id: number) => { setDeleteId(id); setShowConfirm(true); }}
                    onView={(id: number) => router.push(`/complaints/${id}`)}
                  />
                </div>
              ))}
            </div>
          </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(p) => { setCurrentPage(p); getComplaints(); }} />
        </Col>
      </Row>
  )
}

export default ComplaintList
