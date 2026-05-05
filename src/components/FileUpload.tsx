"use client";

import { Card } from "react-bootstrap";
import IconifyIcon from "./wrappers/IconifyIcon";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { formatUrl } from "@/types/utils";

interface FileUploadProps {
  title: string;
  type?: "images" | "videos" | "files" | "design";
  required?: boolean;
  error?: string;
  defaultUrl?: string; // previous file download URL
  defaultName?: string; // previous file name
  onChange?: (file: File | null) => void;
}

const FileUpload = ({
  title,
  type,
  required = false,
  error,
  defaultUrl,
  defaultName,
  onChange,
}: FileUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    defaultUrl ?? null,
  );

  useEffect(() => {
    if (defaultUrl) setPreviewUrl(defaultUrl);
  }, [defaultUrl]);

  useEffect(() => {
    if (defaultName) {
      setSelectedFile(
        new File([""], defaultName, { type: "text/plain" }), // placeholder file
      );
    }
  }, [defaultName]);

  const acceptMap: Record<string, string[]> = {
    images: ["image/*"],
    videos: [".mp4", ".mov", ".avi", ".mkv"],
    files: [".pdf", ".doc", ".docx", ".zip", ".txt"],
    design: [
      ".psd",
      ".ai",
      ".xd",
      ".fig",
      ".png",
      ".jpg",
      ".jpeg",
      ".webp",
      ".gif",
      ".pdf",
    ],
  };

  const helperMap: Record<string, string> = {
    images: "PNG, JPG, JPEG (1600x1200 recommended)",
    videos: "MP4, MOV, AVI, MKV",
    files: "PDF, DOC, DOCX, ZIP, TXT",
    design: "PSD, AI, XD, FIG formats,PNG, GIF,JPG,PDF",
  };

  const fileType = type ? type : "images";
  const accept = acceptMap[fileType]?.join(",") ?? "*";
  const helperText = helperMap[fileType] ?? "Upload your file";

  const openPicker = () => fileInputRef.current?.click();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    if (onChange) onChange(file);

    if (file && type === "images") {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  return (
    <Card className="border rounded-3 p-3 shadow-sm mb-3">
      <label className="fw-semibold mb-2 d-block">
        {title} {required && <span className="text-danger">*</span>}
      </label>

      <div
        className={`rounded-3 p-3 d-flex align-items-center gap-3 cursor-pointer bg-light-subtle ${
          error ? "border border-danger" : "border"
        }`}
        onClick={openPicker}
      >
        <IconifyIcon icon="bxs:cloud-upload" className="fs-18 text-dark" />

        <div className="flex-grow-1">
          <p className="mb-0 small fw-medium text-primary">Click to upload</p>
          <p className="mb-0 text-muted small">{helperText}</p>
        </div>
      </div>

      {/* hidden input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="d-none"
      />

      {/* Preview / file name */}
      {(selectedFile || previewUrl) && (
        <div className="mt-3">
          {type === "images" && previewUrl ? (
            <Image
              src={formatUrl(previewUrl)}
              alt="preview"
              width={100}
              height={70}
              className="rounded border"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="d-flex align-items-center gap-2">
              <IconifyIcon icon="bxs:file" className="text-secondary fs-5" />

              <span className="small text-muted">
                {selectedFile
                  ? selectedFile.name // name.ext
                  : defaultUrl
                    ? defaultUrl.split("/").pop() // extract filename.ext from URL
                    : "No file selected"}
              </span>
            </div>
          )}
        </div>
      )}

      {error && <p className="text-danger small mt-1">{error}</p>}
    </Card>
  );
};

export default FileUpload;
