"use client";
import { Card, Col, FormLabel, FormText, Row } from "react-bootstrap";
import Dropzone from "react-dropzone";

import useFileUploader from "@/hooks/useFileUploader";
import type { DropzoneFormInputProps } from "@/types/component-props";
import Link from "next/link";
import IconifyIcon from "../wrappers/IconifyIcon";

const DropzoneFormInput = ({
  label,
  labelClassName,
  helpText,
  iconProps,
  showPreview,
  className,
  text,
  textClassName,
  accept,
  onFileUpload,
  maxFiles, // Removed default here
}: DropzoneFormInputProps) => {
  const { selectedFiles, handleAcceptedFiles, removeFile } =
    useFileUploader(showPreview);
  return (
    <>
      {label && <FormLabel className={labelClassName}>{label}</FormLabel>}

      <Dropzone
        onDrop={(acceptedFiles) =>
          handleAcceptedFiles(acceptedFiles, onFileUpload)
        }
        maxFiles={maxFiles}
        accept={accept}
      >
        {({ getRootProps, getInputProps }) => (
          <>
            <div
              className={`border border-dashed rounded-4 overflow-hidden bg-light-subtle position-relative cursor-pointer d-flex justify-content-center align-items-center p-4 mt-2 ${className || ''}`}
              {...getRootProps()}
              style={{ minHeight: "200px" }}
            >
              <input {...getInputProps()} />
              <div className="text-center">
                <IconifyIcon
                  icon={iconProps?.icon ?? "bx:cloud-upload"}
                  className="fs-3 text-dark mb-2"
                  {...iconProps}
                />
                <p className={`text-muted small mb-1 fw-semibold ${textClassName || ''}`}>{text}</p>
                {helpText && typeof helpText === "string" ? (
                  <FormText className="d-block text-muted small">{helpText}</FormText>
                ) : (
                  <div className="text-muted small">{helpText}</div>
                )}
              </div>
            </div>
            {showPreview && selectedFiles.length > 0 && (
              <div className="dz-preview mt-3">
                {(selectedFiles || []).map((file, idx) => {
                  const ext = file.name.substr(file.name.lastIndexOf(".") + 1);
                  return (
                    <Card
                      className="mt-1 mb-0 shadow-none border"
                      key={idx + "-file"}
                    >
                      <div className="p-2">
                        <Row className="align-items-center">
                          {file.preview ? (
                            <Col className="col-auto">
                              <img
                                data-dz-thumbnail=""
                                className="avatar-sm rounded bg-light"
                                alt={file.name}
                                src={file.preview}
                              />
                            </Col>
                          ) : (
                            <Col className="col-auto">
                              <div className="avatar-sm">
                                <span className="avatar-title bg-primary rounded">
                                  {ext.toUpperCase()}
                                </span>
                              </div>
                            </Col>
                          )}
                          <Col className="ps-0">
                            <Link href="" className="text-muted fw-bold">
                              {file.name}
                            </Link>
                            <p className="mb-0">
                              <strong>{file.formattedSize}</strong>
                            </p>
                          </Col>
                          <Col className="text-end">
                            <Link
                              href=""
                              className="btn btn-link btn-lg text-muted shadow-none"
                            >
                              <div className="flex-shrink-0 ms-3">
                                <button
                                  data-dz-remove
                                  className="btn btn-sm btn-primary"
                                  onClick={() => removeFile(file)}
                                >
                                  Delete
                                </button>
                              </div>
                            </Link>
                          </Col>
                        </Row>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        )}
      </Dropzone>
    </>
  );
};

export default DropzoneFormInput;
