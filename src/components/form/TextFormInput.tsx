"use client";
import { type InputHTMLAttributes } from "react";
import {
  FormControl,
  FormGroup,
  FormLabel,
  type FormControlProps,
} from "react-bootstrap";
import Feedback from "react-bootstrap/esm/Feedback";
import {
  Controller,
  type FieldPath,
  type FieldValues,
  type PathValue,
} from "react-hook-form";

import type { FormInputProps } from "@/types/component-props";
import { formatNumber } from "@/types/utils";

const TextIconFormInput = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  containerClassName,
  control,
  id,
  labelClassName,
  label,
  noValidate,
  icon,
  required = true,
  tips = "",
  ...other
}: FormInputProps<TFieldValues> &
  FormControlProps &
  InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> & {
    icon?: React.ReactNode;
    rows?: number;
    tips?: string;
  }) => {
  return (
    <Controller<TFieldValues, TName>
      name={name as TName}
      defaultValue={"" as PathValue<TFieldValues, TName>}
      control={control}
      render={({ field, fieldState }) => (
        <FormGroup className={`mb-3 ${containerClassName ?? ""}`}>
          {/* LABEL */}
          {label && (
            <FormLabel htmlFor={id ?? name} className={labelClassName}>
              {label}
              {required && <span className="text-danger ms-1">*</span>}
            </FormLabel>
          )}

          {/* ICON INPUT */}
          {icon ? (
            <div className="input-group">
              <span className="input-group-text">{icon}</span>

              <FormControl
                id={id ?? name}
                {...other}
                {...field}
                // 🔥 Make text black & increase size
                className={`${other.className ?? ""} text-dark`}
                isInvalid={Boolean(fieldState.error?.message)}
              />
            </div>
          ) : (
            <FormControl
              id={id ?? name}
              {...other}
              {...field}
              className={`${other.className ?? ""} text-dark fs-6`}
              isInvalid={Boolean(fieldState.error?.message)}
            />
          )}
          {field.value > 900 && (
            <small className="text-primary">
              {tips} {formatNumber(field.value)} 
            </small>
          )}

          {/* ERROR */}
          {!noValidate && fieldState.error?.message && (
            <Feedback type="invalid">{fieldState.error?.message}</Feedback>
          )}
        </FormGroup>
      )}
    />
  );
};

export default TextIconFormInput;
