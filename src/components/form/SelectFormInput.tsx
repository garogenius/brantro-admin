"use client";

import { FormLabel } from "react-bootstrap";
import Feedback from "react-bootstrap/esm/Feedback";
import { Controller, FieldPath, FieldValues } from "react-hook-form";
import ReactSelect, { type Props } from "react-select";

import type { FormInputProps } from "@/types/component-props";

const SelectFormInput = <
  Option extends { value: string; label: string },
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
  required = true, // 🔥 default required
  ...other
}: FormInputProps<TFieldValues> & Props<Option>) => {
  return (
    <Controller<TFieldValues, TName>
      control={control}
      name={name as TName}
      render={({ field, fieldState }) => (
        <div className={containerClassName}>
          {/* LABEL WITH REQUIRED STAR */}
          {label &&
            (typeof label === "string" ? (
              <FormLabel htmlFor={id ?? name} className={labelClassName}>
                {label}
                {required && <span className="text-danger ms-1">*</span>}
              </FormLabel>
            ) : (
              <>{label}</>
            ))}

          {/* react-select */}
          {/* @ts-ignore */}
          <ReactSelect<Option>
            {...other}
            {...field}
            options={options}
            onChange={(e) => field.onChange(e?.value)}
            value={
              Array.isArray(options) &&
              options?.find((op) => "value" in op && op.value == field.value)
            }
            classNamePrefix="react-select"
            id={id ?? name}
          />

          {/* Error message */}
          {!noValidate && fieldState.error?.message && (
            <Feedback type="invalid">{fieldState.error?.message}</Feedback>
          )}
        </div>
      )}
    />
  );
};

export default SelectFormInput;
