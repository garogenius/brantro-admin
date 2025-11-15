// ThumbnailUpload.tsx
"use client";

import { Card } from "react-bootstrap";
import IconifyIcon from "./wrappers/IconifyIcon";
import Image from "next/image";
import { useRef } from "react";
import { formatUrl } from "@/types/utils";

interface ThumbnailUploadProps {
  title?: string;
  required?: boolean;
  value?: File | null;
  defaultUrl?: string;
  error?: string;
  onChange: (file: File | null) => void;
}

const ThumbnailUpload = ({
  title = "Upload Thumbnail",
  required = true,
  value,
  defaultUrl,
  error,
  onChange,
}: ThumbnailUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const openPicker = () => inputRef.current?.click();

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onChange(file);
  };

  const previewUrl = value
    ? URL.createObjectURL(value)
    : defaultUrl
      ? defaultUrl
      : null;

  return (
    <Card className="border-0 shadow-sm rounded-4 mb-3">
      <div className="p-3">
        <h5 className="fw-semibold mb-2">
          {title}
          {required && <span className="text-danger ms-1">*</span>}
        </h5>

        <div
          onClick={openPicker}
          className={`border rounded-4 overflow-hidden bg-light-subtle position-relative cursor-pointer
            d-flex justify-content-center align-items-center
            ${error ? "border-danger" : ""}
          `}
          style={{ height: 200 }}
        >
          {previewUrl ? (
            <Image
              src={formatUrl(previewUrl)}
              alt="Thumbnail"
              fill
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="text-center">
              <IconifyIcon icon="bxs:camera" className="fs-3 text-dark" />
              <p className="text-muted small mb-0">Click to upload</p>
            </div>
          )}

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="d-none"
            onChange={handleSelect}
          />
        </div>

        {error && <div className="text-danger mt-1 small">{error}</div>}
      </div>
    </Card>
  );
};

export default ThumbnailUpload;
