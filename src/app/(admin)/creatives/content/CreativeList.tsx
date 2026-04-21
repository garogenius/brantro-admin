"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Card, CardHeader, CardTitle, Col, Row, Button } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import ConfirmModal from "@/components/ConfirmModal";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useCreatives from "@/hooks/useCreatives";
import CreativeCard from "./components/CreativeCard";
import CreativeCardShimmer from "./components/CreativeCardShimmer";
import SidebarFilter from "@/app/(admin)/templates/content/components/SidebarFilter";
import useCategories from "@/hooks/useCategories";
import FilterSummary from "@/components/FilterSummary";
import { Filter } from "@/types/filter.model";

const CreativeList = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userIdParam = searchParams.get("userId");
  const targetFilter = {} as Filter;
  if (userIdParam) targetFilter.createdById = Number(userIdParam);

  const {
    creatives,
    fetching,
    loading,
    getCreatives,
    deleteCreative,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    filter,
    setFilter,
  } = useCreatives(targetFilter);
  const { categories } = useCategories({ type: "CREATIVE" });
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const handleSearch = (e: any) => {
    const val = e?.target?.value ?? "";
    setSearch(val);
    setCurrentPage(0);
  };

  useEffect(() => {
    getCreatives();
  }, [getCreatives]);

  return (
    <Row>
      <ConfirmModal
        show={showConfirm}
        title="Delete Creative?"
        message="Are you sure you want to delete this creative? This action cannot be undone."
        loading={loading}
        onConfirm={() => {
          if (deleteId != null) deleteCreative(deleteId);
          setShowConfirm(false);
        }}
        onCancel={() => setShowConfirm(false)}
      />

      <Col lg={9}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              All Creatives
            </CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search creatives..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => getCreatives()}
              />

              <FilterButton
                title="Status"
                options={[
                  { label: "All", value: "" },
                  { label: "Active", value: "ACTIVE" },
                  { label: "Pending", value: "PENDING" },
                  { label: "Inactive", value: "INACTIVE" },
                ]}
                onSelect={(v) => {
                  setFilter({ status: v.toString() });
                  setCurrentPage(0);
                  getCreatives();
                }}
              />

              <Button
                size="sm"
                onClick={() => router.push(`/creatives/upload`)}
                style={{
                  backgroundColor: "#003380",
                  borderColor: "#003380",
                  color: "#fff",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#002966";
                  e.currentTarget.style.borderColor = "#002966";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#003380";
                  e.currentTarget.style.borderColor = "#003380";
                }}
              >
                <IconifyIcon icon="bx:upload" /> Upload Creative
              </Button>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && <CreativeCardShimmer />}

          {!fetching && creatives.length === 0 && (
            <EmptyState title="Creatives" message="No creative found" />
          )}

          <div className="row g-3">
            {creatives.map((item) => (
              <div key={item.id} className="col-md-6 col-xl-6 d-flex">
                <CreativeCard
                  creative={item}
                  onDelete={(id) => {
                    setDeleteId(id);
                    setShowConfirm(true);
                  }}
                  onView={(id) => router.push(`/creatives/${id}`)}
                />
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(p) => {
              setCurrentPage(p);
              getCreatives();
            }}
          />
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
              setFilter({ ...filter, categoryId: id, categoryName: name });
            } else {
              delete filter?.categoryId;
              delete filter?.categoryName;
              setFilter({ ...filter });
            }
            setCurrentPage(0);
            getCreatives();
          }}
          onCostChange={(cost) => {
            setFilter({ ...filter, cost });
            setCurrentPage(0);
            getCreatives();
          }}
          onRatingChange={(rating) => {
            setFilter({ ...filter, rating });
            setCurrentPage(0);
            getCreatives();
          }}
        />
      </Col>
    </Row>
  );
};

export default CreativeList;
