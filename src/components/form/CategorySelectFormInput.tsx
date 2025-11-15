"use client";

import { useRef } from "react";
import { Controller, FieldPath, FieldValues } from "react-hook-form";
import { FormGroup, FormLabel } from "react-bootstrap";

interface CategorySelectFormInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  label?: string;
  type: "template" | "location";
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
  control,
  containerClassName,
  labelClassName,
  required = true,
}: CategorySelectFormInputProps<TFieldValues, TName>) {
  const choicesRef = useRef<HTMLSelectElement>(null);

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
            onChange={(e) => field.onChange(Number(e.target.value))} 
          >
            <option value="">Choose a category</option>

            {CATEGORY_OPTIONS[type].map((cat) => (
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
