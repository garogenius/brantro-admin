"use client";
import React, { useEffect, useMemo, useRef } from "react";
import { Controller, FieldPath, FieldValues } from "react-hook-form";
import { FormGroup, FormLabel } from "react-bootstrap";
import useCategories from "@/hooks/useCategories";

interface CategorySelectFormInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  label?: string;
  type: string;
  subType?: string;
  control: any;
  containerClassName?: string;
  labelClassName?: string;
  required?: boolean;
}

const CATEGORY_OPTIONS: Record<
  string,
  { id: number; value: string; label: string }[]
> = {
  template: [
    { id: 1, value: "fashion", label: "Fashion" },
    { id: 2, value: "electronics", label: "Electronics" },
    { id: 3, value: "footwear", label: "Footwear" },
  ],

  location: [
    { id: 1, value: "ikka", label: "Ikka" },
    { id: 2, value: "wuse", label: "Wuse Zone 6" },
    { id: 3, value: "maitama", label: "Maitama" },
  ],
};

function CategorySelectFormInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  type,
  subType,
  control,
  containerClassName,
  labelClassName,
  required = true,
}: CategorySelectFormInputProps<TFieldValues, TName>) {
  const choicesRef = useRef<HTMLSelectElement>(null);

  // Load categories from API and use when available
  const { categories, getCategories, setFilter, setCurrentPage, filter, currentPage } = useCategories();

  useEffect(() => {
    // Reset to first page and set filter
    setCurrentPage(0);
    setFilter({ type: type.toUpperCase(), subType });
  }, [type, subType, setCurrentPage, setFilter]);

  // Separate effect to fetch when filter or page changes
  useEffect(() => {
    if (filter) {
      getCategories();
    }
  }, [filter, currentPage, getCategories]);

  const apiOptions = useMemo(() => {
    if (!categories || categories.length === 0) return undefined;
    return categories.map((c) => ({ id: c.id, value: String(c.id), label: c.name }));
  }, [categories]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FormGroup className={containerClassName}>
          {/* Label */}
          {label && (
            <FormLabel htmlFor={name as string} className={labelClassName}>
              {label}
              {required && <span className="text-danger ms-1">*</span>}
            </FormLabel>
          )}

          {/* Select */}
          <select
            ref={choicesRef}
            className={`form-control ${fieldState.error ? "is-invalid" : ""}`}
            id={name as string}
            value={field.value ?? ""}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => field.onChange(Number(e.target.value))}
            disabled={!apiOptions || apiOptions.length === 0}
          >
            {!apiOptions || apiOptions.length === 0 ? (
              <option value="">Loading categories...</option>
            ) : (
              <option value="">Choose a category</option>
            )}
            {(apiOptions ?? []).map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>

          {/* Error */}
          {fieldState.error && (
            <div className="invalid-feedback">{fieldState.error.message}</div>
          )}
        </FormGroup>
      )}
    />
  );
}

export default CategorySelectFormInput;
