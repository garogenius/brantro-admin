// src/app/(dashboard)/categories/page.tsx or CategoryList.tsx
"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  Row,
  Col,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Form,
  Button,
  InputGroup,
} from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import useCategories from "@/hooks/useCategories";
import Pagination from "@/components/Pagination";
import { Category } from "@/types/category.model";
import CategoryCard from "./components/CategoryCard";
import CategoryModal from "./components/CategoryModal";
import EmptyState from "@/components/EmptyState";
import CategoryCardShimmer from "./components/CategoryShimmer";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import CategoryEmptyState from "./components/CategoryEmptyState";

const CategoryList: React.FC = () => {
  const {
    categories,
    loading,
    fetching,
    getCategories,
    deleteCategory,
    control,
    reset,
    setValue,
    addCategory,
    updateCategory,
    currentPage,
    totalPages,
    setCurrentPage,
    search,
    setSearch,
    success,
    setSuccess,
    filter,
    setFilter,
  } = useCategories();

  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  useEffect(() => {
    if (success) {
      setShowModal(false);
      getCategories();
      setSuccess(false);
    }
  }, [success, getCategories, setSuccess]);

  const handleAddClick = () => {
    setEditingCategory(null);
    reset({
      name: "",
      type: "",
      description: "",
    });
    setShowModal(true);
  };

  const handleEditClick = useCallback(
    (category: Category) => {
      setEditingCategory(category);
      reset({
        name: category.name || "",
        type: category.type || "",
        description: category.description || "",
      });
      setShowModal(true);
    },
    [reset]
  );

  const handleDeleteClick = useCallback(
    async (category: Category) => {
      const confirmed = window.confirm(
        `Are you sure you want to delete category "${category.name}"?`
      );
      if (!confirmed) return;

      await deleteCategory(category.id);
      await getCategories();
    },
    [deleteCategory, getCategories]
  );

  const handlePageChange = (page: number) => {
    // Pagination component is 1-based; state is 0-based
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page - 1);
    getCategories();
  };

  const isEmpty = !fetching && (!categories || categories.length === 0);

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">
                All Categories
              </CardTitle>

              <div className="d-flex flex-wrap gap-2">
                <SearchInput
                  placeholder="Search categories..."
                  value={search}
                  onChange={(val) => {
                    setSearch(val);
                    setCurrentPage(0);
                  }}
                  onSearch={() => getCategories()}
                />

                <FilterButton
                  title="Filters"
                  options={[
                    { label: "All", value: "" },
                    { label: "Template", value: "TEMPLATE" },
                    { label: "Location", value: "LOCATION" },
                    { label: "Service", value: "SERVICE" },
                    { label: "Creative", value: "CREATIVE" },
                    { label: "Other", value: "OTHER" },
                  ]}
                  onSelect={(v) => {
                    setFilter({ type: v.toString() });
                    setCurrentPage(0);
                    getCategories();
                  }}
                />

                {/* Add Category */}
                <Button
                  size="sm"
                  onClick={handleAddClick}
                  style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
                >
                  <IconifyIcon
                    icon="solar:add-square-bold-duotone"
                    className="me-1"
                  />
                  Add Category
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Shimmer loading state */}
          {fetching && <CategoryCardShimmer />}

          {/* Empty state */}
          {isEmpty && (
            <CategoryEmptyState
              onAdd={() => {
                setShowModal(true);
              }}
            />
          )}

          {/* Categories grid */}
          {!fetching && !isEmpty && (
            <Row className="g-2">
              {categories.map((category: Category) => (
                <Col key={category.id} xs={12} md={6} lg={4}>
                  <CategoryCard
                    category={category}
                    onEdit={() => handleEditClick(category)}
                    onDelete={() => handleDeleteClick(category)}
                  />
                </Col>
              ))}
            </Row>
          )}

          {/* Pagination */}
          {!isEmpty && totalPages > 1 && (
            <Pagination
              currentPage={currentPage + 1}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </Col>
      </Row>

      {/* Shared Add/Edit Modal */}
      <CategoryModal
        show={showModal}
        isEditing={!!editingCategory}
        onHide={() => setShowModal(false)}
        onSubmit={editingCategory ? updateCategory : addCategory}
        loading={loading}
        control={control}
      />
    </>
  );
};

export default CategoryList;
