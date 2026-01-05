"use client";

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, Col, Row, Button } from 'react-bootstrap'
import TemplateCardShimmer from '@/app/(admin)/templates/content/components/TemplateCardShimmer'
import ServiceCard from '@/app/(admin)/services/content/components/ServiceCard'
import useServices from '@/hooks/useServices'
import { useEffect, useState } from 'react'
import ConfirmModal from '@/components/ConfirmModal'
import SidebarFilter from '@/app/(admin)/templates/content/components/SidebarFilter'
import useCategories from '@/hooks/useCategories'
import PriceRangeFilter from '@/app/(admin)/services/content/components/PriceRangeFilter'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import FilterButton from '@/components/FilterButton'
import SearchInput from '@/components/SearchInput'
import { useRouter } from 'next/navigation'

const ServiceList = () => {
  const {
    services,
    fetching,
    loading,
    getServices,
    deleteService,
    success,
    setSuccess,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
  } = useServices()

  const { getCategories, categories } = useCategories()
  const router = useRouter()

  const [showConfirm, setShowConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  useEffect(() => {
    getServices()
  }, [getServices])

  useEffect(() => {
    getCategories()
  }, [getCategories])

  useEffect(() => {
    if (success) {
      getServices()
      setSuccess(false)
    }
  }, [success, getServices, setSuccess])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(0);
  };

  const handlePageChange = (page: number) => {
    if (page < 0 || page >= totalPages) return
    setCurrentPage(page)
    getServices()
  }

  return (
    <Row>
      <ConfirmModal
        show={showConfirm}
        title="Delete Service?"
        message="Are you sure you want to delete this service? This action cannot be undone."
        loading={loading}
        onConfirm={() => {
          if (deleteId != null) deleteService(deleteId)
          setShowConfirm(false)
        }}
        onCancel={() => setShowConfirm(false)}
      />

      {/* Main grid first (left, lg=9) to match Template page arrangement */}
      <Col lg={9}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div className="d-flex flex-wrap gap-2 ms-auto">
              <SearchInput
                placeholder="Search services..."
                value={search}
                onChange={(val) => {
                  setSearch(val)
                  setCurrentPage(0)
                }}
                onSearch={() => getServices()}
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
                  getServices()
                }}
              />
              <Button 
                size="sm" 
                onClick={() => router.push(`/services/upload`)}
                style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
              >
                <IconifyIcon icon="solar:add-square-bold-duotone" className="me-1" />
                Add Service
              </Button>
            </div>
          </CardHeader>
        </Card>

        <div className="mt-3">
          {fetching && <TemplateCardShimmer />}

          {!fetching && services.length === 0 && (
            <EmptyState title="Services" message="No services found" icon="solar:calendar-remove-bold-duotone" />
          )}

          {!fetching && services.length > 0 && (
            <div className="row g-3">
              {services.map((svc) => (
                <div key={svc.id} className="col-md-6 col-xl-4">
                  <ServiceCard
                    service={svc}
                    onDelete={(id) => {
                      setDeleteId(id)
                      setShowConfirm(true)
                    }}
                    onView={(id) => router.push(`/services/${id}`)}
                  />
                </div>
              ))}
            </div>
          )}

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(p) => {
            setCurrentPage(p)
            getServices()
          }} />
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
                onChange={handleSearch}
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
            getServices()
          }}
          onCostChange={(cost) => {
            setFilter({ ...filter, cost })
            setCurrentPage(0)
            getServices()
          }}
          onRatingChange={(rating) => {
            setFilter({ ...filter, rating })
            setCurrentPage(0)
            getServices()
          }}
        />

        {/* Product Price range filter */}
        <PriceRangeFilter
          initialMin={filter?.minPrice ?? 0}
          initialMax={filter?.maxPrice ?? 1500}
          min={0}
          max={1500}
          onChange={(min, max) => {
            setFilter({ ...filter, minPrice: min, maxPrice: max })
            setCurrentPage(0)
            getServices()
          }}
        />
      </Col>

      {/* No modals; page-based add/edit */}
    </Row>
  )
}

export default ServiceList
