"use client";

import { FormLabel } from "react-bootstrap";
import Feedback from "react-bootstrap/esm/Feedback";
import { Controller, FieldPath, FieldValues } from "react-hook-form";
import ReactSelect, { type Props } from "react-select";

import type { FormInputProps } from "@/types/component-props";

const MultiSelectFormInput = <
  Option extends { value: string | number; label: string },
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  id,
  name,
  label,
  className,
  containerClassName,
  labelClassName,
  noValidate,
  options,
  required = true,
  ...other
}: FormInputProps<TFieldValues> & Props<Option>) => {
  return (
    <Controller<TFieldValues, TName>
      control={control}
      name={name as TName}
      render={({ field, fieldState }) => (
        <div className={containerClassName}>
          {label && (
            <FormLabel htmlFor={id ?? name} className={labelClassName}>
              {label}
              {required && <span className="text-danger ms-1">*</span>}
            </FormLabel>
          )}

          {/* @ts-ignore */}
          <ReactSelect<Option, true>
            {...other}
            {...field}
            isMulti
            options={options}
            onChange={(vals: any) => field.onChange((vals ?? []).map((v: any) => v.value))}
            value={Array.isArray(field.value) ? (field.value as any[]).map((v) => (options ?? []).find((op: any) => op.value == v)).filter(Boolean) : ([] as any)}
            classNamePrefix="react-select"
            id={id ?? name}
          />

          {!noValidate && fieldState.error?.message && (
            <Feedback type="invalid">{fieldState.error?.message}</Feedback>
          )}
        </div>
      )}
    />
  );
};

export default MultiSelectFormInput;
