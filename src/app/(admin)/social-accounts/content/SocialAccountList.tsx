"use client";

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Card, CardHeader, CardTitle, Col, Row } from 'react-bootstrap'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'
import SearchInput from '@/components/SearchInput'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import useSocialAccounts from '@/hooks/useSocialAccounts'
import SocialAccountCard from './components/SocialAccountCard'
import SocialAccountCardShimmer from './components/SocialAccountCardShimmer'

const SocialAccountList = () => {
  const {
    socialAccounts,
    fetching,
    getSocialAccounts,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
  } = useSocialAccounts()

  const router = useRouter()

  useEffect(() => {
    getSocialAccounts()
  }, [getSocialAccounts])

  const handlePageChange = (page: number) => {
    setCurrentPage(page - 1)
  }

  return (
    <Row>
      <Col lg={12}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">All Social Accounts</CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search social accounts..."
                value={search}
                onChange={(val) => {
                  setSearch(val)
                  setCurrentPage(0)
                }}
                onSearch={() => getSocialAccounts()}
              />
            </div>
          </CardHeader>
        </Card>

        <div className="mt-3">
          {fetching && <SocialAccountCardShimmer />}

          {!fetching && socialAccounts.length === 0 && (
            <EmptyState title="Social Accounts" message="No social accounts found" />
          )}

          {!fetching && socialAccounts.length > 0 && (
            <div className="row g-3">
              {socialAccounts.map((item) => (
                <div key={item.id} className="col-md-6 col-xl-4 d-flex">
                  <SocialAccountCard
                    socialAccount={item}
                    onView={(id) => router.push(`/social-accounts/${id}`)}
                  />
                </div>
              ))}
            </div>
          )}

          {!fetching && socialAccounts.length > 0 && totalPages > 1 && (
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </Col>
    </Row>
  )
}

export default SocialAccountList

