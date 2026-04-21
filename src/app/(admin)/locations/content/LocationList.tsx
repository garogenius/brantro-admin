"use client";
import { Button, Card, CardHeader, CardTitle, Col, Row } from "react-bootstrap";
import EmptyState from "@/components/EmptyState";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import SidebarFilter from "@/app/(admin)/templates/content/components/SidebarFilter";
import ConfirmModal from "@/components/ConfirmModal";
import { useEffect, useState } from "react";
import Pagination from "@/components/Pagination";
import FilterButton from "@/components/FilterButton";
import SearchInput from "@/components/SearchInput";
import { useSearchParams, useRouter } from "next/navigation";
import useCategories from "@/hooks/useCategories";
import FilterSummary from "@/components/FilterSummary";
import LocationCard from "./components/LocationCard";
import LocationCardShimmer from "./components/LocationCardShimmer";
import useLocations from "@/hooks/useLocations";

const LocationList = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const userIdParam = searchParams.get("userId");

  const { getCategories, categories, setFilter: setFilterCategories } = useCategories();
  const {
    fetching,
    loading,
    locations,
    currentPage,
    totalPages,
    setSearch,
    search,
    setCurrentPage,
    filter,
    setFilter,
    getLocations,
    deleteLocation,
  } = useLocations({
    ...(typeParam ? { type: typeParam } : {}),
    ...(userIdParam ? { userId: Number(userIdParam) } : {})
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(0);
  };

  useEffect(() => {
    setFilter((prev) => {
      if (typeParam === prev?.type) return prev;
      if (typeParam) {
        return { ...prev, type: typeParam };
      } else {
        const newFilter = { ...prev };
        delete newFilter.type;
        return newFilter;
      }
    });
  }, [typeParam, setFilter]);

  useEffect(() => {
    getLocations();
  }, [currentPage, search, filter, getLocations]);

  useEffect(() => {
    setFilterCategories((prev) => {
      const subType = typeParam || undefined;
      if (prev?.type === "LOCATION" && prev?.subType === subType) return prev;
      return { type: "LOCATION", subType };
    });
    // getCategories() will be triggered automatically if filter changes inside CategorySelectFormInput or useCategories logic.
  }, [typeParam, setFilterCategories]);

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showConfirm, setShowConfirm] = useState<boolean>(false);

  const getPageTitle = () => {
    if (typeParam === "BILLBOARD") return "Manage Billboard";
    if (typeParam === "SCREEN") return "Digital Screen";
    if (typeParam === "WALL") return "Wall";
    if (typeParam === "VEHICLE") return "Vehicles";
    return "All Locations";
  };

  const getAddButtonText = () => {
    if (typeParam === "BILLBOARD") return "Create or Upload Billboard";
    if (typeParam === "SCREEN") return "Create or Upload Digital Screen";
    if (typeParam === "WALL") return "Create or Upload Wall";
    if (typeParam === "VEHICLE") return "Create or Upload Vehicle";
    return "Add Location";
  };

  return (
    <Row>
      <ConfirmModal
        show={showConfirm}
        title="Delete Location?"
        message="Are you sure you want to delete this location? This action cannot be undone."
        onConfirm={() => {
          if (deleteId) deleteLocation(deleteId);
          setShowConfirm(false);
        }}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />

      <Col lg={9}>
        <Card className="border-0 shadow-sm mb-0">
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              {getPageTitle()}
            </CardTitle>

            <div className="d-flex flex-wrap gap-2">
              <SearchInput
                placeholder="Search locations..."
                value={search}
                onChange={(val) => {
                  setSearch(val);
                  setCurrentPage(0);
                }}
                onSearch={() => { }}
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
                  setFilter((prev) => ({ ...prev, status: v.toString() }));
                  setCurrentPage(0);
                }}
              />

              <Button
                size="sm"
                onClick={() => {
                  router.push(`/locations/upload${typeParam ? `?type=${typeParam}` : ""}`);
                }}
                style={{ backgroundColor: '#003380', borderColor: '#003380', color: '#fff' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#002966'; e.currentTarget.style.borderColor = '#002966'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#003380'; e.currentTarget.style.borderColor = '#003380'; }}
              >
                <IconifyIcon icon="bx-plus" /> {getAddButtonText()}
              </Button>
            </div>
          </CardHeader>
        </Card>
        <FilterSummary filter={filter} />

        <div className="mt-3">
          {fetching && <LocationCardShimmer />}

          {!fetching && locations.length === 0 && (
            <EmptyState title="Locations" message="No location found" />
          )}

          <div className="row g-3">
            {locations.map((item) => (
              <div key={item.id} className="col-md-6 col-xl-6 d-flex">
                <LocationCard
                  location={item}
                  onDelete={(id) => {
                    setDeleteId(id);
                    setShowConfirm(true);
                  }}
                  onView={(id) => router.push(`/locations/${id}`)}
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
              setFilter((prev) => ({
                ...prev,
                categoryId: id,
                categoryName: name,
              }));
            } else {
              setFilter((prev) => {
                const newFilter = { ...prev };
                delete newFilter.categoryId;
                delete newFilter.categoryName;
                return newFilter;
              });
            }
            setCurrentPage(0);
          }}
          onCostChange={(cost) => {
            setFilter((prev) => ({
              ...prev,
              cost: cost,
            }));
            setCurrentPage(0);
          }}
          onRatingChange={(rating) => {
            setFilter((prev) => ({
              ...prev,
              rating: rating,
            }));
            setCurrentPage(0);
          }}
        />
      </Col>
    </Row>
  );
};

export default LocationList;
