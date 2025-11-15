"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { Category } from "@/types/category.model";
import Link from "next/link";
import { Card, CardBody } from "react-bootstrap";

interface SidebarFilterProps {
  categories: Category[];
  onCategoryChange: (id?: number, name?: string) => void;
  onCostChange: (type: "free" | "paid" | "sold") => void;
  onRatingChange: (rating: number) => void;
}

const SidebarFilter = ({
  categories,
  onCategoryChange,
  onCostChange,
  onRatingChange,
}: SidebarFilterProps) => {
  return (
    <Card>
      <CardBody className="border-light">
        {categories && (
          <>
            <Link
              href="#"
              className="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16"
              data-bs-toggle="collapse"
              data-bs-target="#categories"
            >
              Categories
              <i className="bx bx-chevron-down ms-auto fs-20" />
            </Link>

            <div id="categories" className="collapse show">
              <div className="mt-2 d-flex flex-column gap-2">
                <div className="form-check">
                  <input
                    type="radio"
                    className="form-check-input"
                    name="category"
                    onChange={() => onCategoryChange()}
                  />
                  <label className="form-check-label">All</label>
                </div>
                {categories.map((cat) => (
                  <div className="form-check" key={cat.id}>
                    <input
                      type="radio"
                      className="form-check-input"
                      name="category"
                      id={`cat-${cat.id}`}
                      onChange={() => onCategoryChange(cat.id, cat.name)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`cat-${cat.id}`}
                    >
                      {cat.name}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ------------------------------------------
            COST FILTER
        ------------------------------------------- */}
        <div className="mt-4">
          <Link
            href="#"
            className="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16"
            data-bs-toggle="collapse"
            data-bs-target="#cost"
          >
            Cost
            <i className="bx bx-chevron-down ms-auto fs-20" />
          </Link>

          <div
            id="cost"
            className="collapse show mt-2 d-flex flex-column gap-2"
          >
            {[
              { id: "free", label: "Free" },
              { id: "paid", label: "Paid" },
              { id: "sold", label: "Sold" },
            ].map((c) => (
              <div className="form-check" key={c.id}>
                <input
                  type="radio"
                  className="form-check-input"
                  name="cost"
                  id={`cost-${c.id}`}
                  onChange={() => onCostChange(c.id as any)}
                />
                <label className="form-check-label" htmlFor={`cost-${c.id}`}>
                  {c.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------
            RATING FILTER
        ------------------------------------------- */}
        <div className="mt-4">
          <Link
            href="#"
            className="btn-link d-flex align-items-center text-dark bg-light p-2 rounded fw-medium fs-16"
            data-bs-toggle="collapse"
            data-bs-target="#rating"
          >
            Rating
            <i className="bx bx-chevron-down ms-auto fs-20" />
          </Link>

          <div
            id="rating"
            className="collapse show mt-2 d-flex flex-column gap-2"
          >
            {[1, 2, 3, 4].map((n) => (
              <div className="form-check" key={n}>
                <input
                  type="radio"
                  className="form-check-input"
                  name="rating"
                  id={`rating-${n}`}
                  onChange={() => onRatingChange(n)}
                />
                <label className="form-check-label" htmlFor={`rating-${n}`}>
                  {n} <IconifyIcon icon="bxs:star" className="text-warning" />{" "}
                  &amp; Above
                </label>
              </div>
            ))}
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default SidebarFilter;
