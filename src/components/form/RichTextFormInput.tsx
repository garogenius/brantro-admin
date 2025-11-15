"use client";

import { FormGroup, FormLabel } from "react-bootstrap";
import Feedback from "react-bootstrap/esm/Feedback";
import { Controller, FieldPath, FieldValues, PathValue } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import type { FormInputProps } from "@/types/component-props";

interface RichTextFormInputProps {
  placeholder?: string;
  required?: boolean;
  minHeight?: number; // 🔥 NEW
  height?: number; // Optional full height override
}

const RichTextFormInput = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  control,
  label,
  id,
  required = true,
  containerClassName,
  noValidate,
  placeholder = "Write something...",
  minHeight = 200, // 🔥 Default height
  height,
  ...other
}: FormInputProps<TFieldValues> & RichTextFormInputProps) => {
  return (
    <Controller<TFieldValues, TName>
      name={name as TName}
      defaultValue={"" as PathValue<TFieldValues, TName>}
      control={control}
      render={({ field, fieldState }) => (
        <FormGroup className={`mb-3 ${containerClassName ?? ""}`}>
          {/* Label */}
          {label && (
            <FormLabel htmlFor={id ?? name}>
              {label}
              {required && <span className="text-danger ms-1">*</span>}
            </FormLabel>
          )}

          {/* Editor */}
          <ReactQuill
            id={id ?? name}
            theme="snow"
            value={field.value || ""}
            onChange={(val) => field.onChange(val)}
            placeholder={placeholder}
            style={{
              minHeight,
              height: height ?? undefined,
            }}
            {...other}
          />

          {/* Error */}
          {!noValidate && fieldState.error?.message && (
            <Feedback type="invalid" className="d-block mt-1">
              {fieldState.error?.message}
            </Feedback>
          )}
        </FormGroup>
      )}
    />
  );
};

export default RichTextFormInput;
