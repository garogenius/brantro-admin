"use client";

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, CardTitle, Col, Row, Button } from 'react-bootstrap'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import FilterButton from '@/components/FilterButton'
import SearchInput from '@/components/SearchInput'
import ConfirmModal from '@/components/ConfirmModal'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import useCampaigns from '@/hooks/useCampaigns'
import CampaignCard from './components/CampaignCard'
import CampaignCardShimmer from './components/CampaignCardShimmer'
import SidebarFilter from '@/app/(admin)/templates/content/components/SidebarFilter'
import useCategories from '@/hooks/useCategories'
import FilterSummary from '@/components/FilterSummary'

const CampaignList = () => {
  const {
    campaigns,
    fetching,
    loading,
    getCampaigns,
    deleteCampaign,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
  } = useCampaigns()

  const router = useRouter()
  const { getCategories, categories } = useCategories()
  const [showConfirm, setShowConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  
  const handleSidebarSearch = (e: any) => {
    const val = e?.target?.value ?? ''
    setSearch(val)
    setCurrentPage(0)
  }

  useEffect(() => {
    getCampaigns()
  }, [getCampaigns])

  useEffect(() => {
    getCategories()
  }, [getCategories])

  return (
    <Row>
      <ConfirmModal
        show={showConfirm}
        title="Delete Campaign?"
        message="Are you sure you want to delete this campaign? This action cannot be undone."
        loading={loading}
        onConfirm={() => {
          if (deleteId != null) deleteCampaign(deleteId)
          setShowConfirm(false)
        }}
        onCancel={() => setShowConfirm(false)}
      />

      <Col lg={9}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">All Campaigns</CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search campaigns..."
                value={search}
                onChange={(val) => {
                  setSearch(val)
                  setCurrentPage(0)
                }}
                onSearch={() => getCampaigns()}
              />

              <FilterButton
                title="Status"
                options={[
                  { label: 'All', value: '' },
                  { label: 'Active', value: 'ACTIVE' },
                  { label: 'Pending', value: 'PENDING' },
                  { label: 'Inactive', value: 'INACTIVE' },
                ]}
                onSelect={(v) => {
                  setFilter({ status: v.toString() })
                  setCurrentPage(0)
                  getCampaigns()
                }}
              />

              <Button 
                size="sm" 
                onClick={() => router.push(`/campaigns/upload`)}
                style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
              >
                <IconifyIcon icon="bx:upload" /> Create Campaign
              </Button>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && <CampaignCardShimmer />}

          {!fetching && campaigns.length === 0 && (
            <EmptyState title="Campaigns" message="No campaigns found" />
          )}

          <div className="row g-2">
            {campaigns.map((item) => (
              <div key={item.id} className="col-md-6 col-xl-4 d-flex">
                <CampaignCard
                  campaign={item as any}
                  onDelete={(id) => { setDeleteId(id); setShowConfirm(true); }}
                  onView={(id) => router.push(`/campaigns/${id}`)}
                />
              </div>
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(p) => { setCurrentPage(p); getCampaigns(); }} />
        </div>
      </Col>

      <Col lg={3}>
        <Card className="bg-light-subtle">
          <CardHeader className="border-0">
            <div className="search-bar me-3 mb-1">
              <span>
                <IconifyIcon icon="bx-search-alt" />
              </span>
              <input
                type="search"
                className="form-control"
                id="search"
                placeholder="Search ..."
                onChange={handleSidebarSearch}
              />
            </div>
          </CardHeader>
        </Card>

        <SidebarFilter
          categories={categories}
          onCategoryChange={(id?: number, name?: string) => {
            if (id && name) {
              setFilter({ ...filter, categoryId: id, categoryName: name })
            } else {
              delete filter?.categoryId
              delete filter?.categoryName
              setFilter({ ...filter })
            }
            setCurrentPage(0)
            getCampaigns()
          }}
          onCostChange={(cost) => {
            setFilter({ ...filter, cost })
            setCurrentPage(0)
            getCampaigns()
          }}
          onRatingChange={(rating) => {
            setFilter({ ...filter, rating })
            setCurrentPage(0)
            getCampaigns()
          }}
        />
      </Col>
    </Row>
  )
}

export default CampaignList
