"use client";
import { Button, Card, CardHeader, CardTitle, Col, Row } from "react-bootstrap";
import TemplateCard from "@/app/(admin)/templates/content/components/TemplateCard";
import EmptyState from "@/components/EmptyState";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import SidebarFilter from "./components/SidebarFilter";
import ConfirmModal from "@/components/ConfirmModal";
import useTemplates from "@/hooks/useTemplates";
import { useEffect, useState } from "react";
import Pagination from "@/components/Pagination";
import TemplateCardShimmer from "./components/TemplateCardShimmer";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import { useRouter, useSearchParams } from "next/navigation";
import useCategories from "@/hooks/useCategories";
import FilterSummary from "@/components/FilterSummary";

const TemplateList = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userIdParam = searchParams.get("userId");

  const {
    fetching,
    loading,
    templates,
    currentPage,
    totalPages,
    setSearch,
    search,
    setCurrentPage,
    filter,
    setFilter,
    getTemplates,
    deleteTemplate,
  } = useTemplates(userIdParam ? { userId: Number(userIdParam) } as any : undefined);

  const { getCategories, categories } = useCategories();

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(0);
  };

  useEffect(() => {
    getTemplates();
  }, [currentPage, search, filter, getTemplates]);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  return (
    <Row>
      <ConfirmModal
        show={showConfirm}
        title="Delete Template?"
        message="Are you sure you want to delete this template? This action cannot be undone."
        onConfirm={() => {
          deleteTemplate(deleteId!);
          setShowConfirm(false);
        }}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />

      <Col lg={9}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              All Templates
            </CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search templates..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => getTemplates()}
              />

              <FilterButton
                title="Filters"
                options={[
                  { label: "All", value: "" },
                  { label: "Active", value: "ACTIVE" },
                  { label: "Pending", value: "PENDING" },
                  { label: "InActive", value: "INACTIVE" },
                ]}
                onSelect={(v) => {
                  setFilter({ type: v.toString() });
                  setCurrentPage(0);
                  getTemplates();
                }}
              />
              <Button
                size="sm"
                onClick={() => {
                  router.push(`/templates/upload`);
                }}
                style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
              >
                <IconifyIcon icon="bx-upload" /> Upload Template
              </Button>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && <TemplateCardShimmer />}

          {!fetching && templates.length === 0 && (
            <EmptyState title="Templates" message="No template found" />
          )}

          {/* TEMPLATE GRID */}
          <div className="row g-3">
            {templates.map((item) => (
              <div key={item.id} className="col-md-6 col-xl-4">
                <TemplateCard
                  template={item}
                  onDelete={(id) => {
                    setDeleteId(id);
                    setShowConfirm(true);
                  }}
                />
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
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
              setFilter({
                ...filter,
                categoryId: id,
                categoryName: name,
              });
            } else {
              delete filter?.categoryId;
              delete filter?.categoryName;
              setFilter({ ...filter });
            }
          }}
          onCostChange={(cost) => {
            setFilter({
              ...filter,
              cost: cost,
            });
          }}
          onRatingChange={(rating) => {
            setFilter({
              ...filter,
              rating: rating,
            });
          }}
        />
      </Col>
    </Row>
  );
};

export default TemplateList;
