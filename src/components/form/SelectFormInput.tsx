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
            onChange={(e: any) => {
              if (other.isMulti) {
                // Multi-select: return array of values
                const selectedValues = Array.isArray(e) ? e.map((item: any) => item.value) : [];
                field.onChange(selectedValues);
              } else {
                // Single select: return single value
                field.onChange(e?.value);
              }
            }}
            value={
              other.isMulti
                ? // Multi-select: return array of option objects
                (Array.isArray(field.value)
                  ? options?.filter((op: any) => "value" in op && field.value.includes(op.value))
                  : [])
                : // Single select: return single option object
                (Array.isArray(options) &&
                  options?.find((op: any) => "value" in op && op.value == field.value))
            }
            classNamePrefix="react-select"
            id={id ?? name}
            styles={{
              control: (base: any, state: any) => ({
                ...base,
                backgroundColor: 'var(--bs-body-bg)',
                borderColor: state.isFocused ? 'var(--bs-input-focus-border-color)' : 'var(--bs-border-color)',
                color: 'var(--bs-body-color)',
                boxShadow: state.isFocused ? 'none' : base.boxShadow,
                '&:hover': {
                  borderColor: 'var(--bs-border-color)',
                },
              }),
              menu: (base: any) => ({
                ...base,
                backgroundColor: 'var(--bs-body-bg)',
                color: 'var(--bs-body-color)',
              }),
              option: (base: any, state: any) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? 'var(--bs-primary)'
                  : state.isFocused
                    ? 'var(--bs-primary-bg-subtle)'
                    : 'transparent',
                color: state.isSelected ? 'var(--bs-white)' : 'var(--bs-body-color)',
                '&:hover': {
                  backgroundColor: state.isSelected ? 'var(--bs-primary)' : 'var(--bs-primary-bg-subtle)',
                },
              }),
              singleValue: (base: any) => ({
                ...base,
                color: 'var(--bs-body-color)',
              }),
              input: (base: any) => ({
                ...base,
                color: 'var(--bs-body-color)',
              }),
              placeholder: (base: any) => ({
                ...base,
                color: 'var(--bs-secondary-color)',
              }),
            }}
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
