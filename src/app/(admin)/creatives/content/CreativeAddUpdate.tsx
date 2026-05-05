"use client";

import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Col,
  Row,
  Button,
} from "react-bootstrap";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import AlertModal from "@/components/AlertModal";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import ThumbnailUpload from "@/components/ThumbnailUpload";
import FileUpload from "@/components/FileUpload";
import useCreatives from "@/hooks/useCreatives";
import CreativeFormShimmer from "./components/CreativeFormShimmer";
import { CREATIVE_TYPE_GROUPED_OPTIONS } from "@/lib/constants/creative-type-options";
import { CREATIVE_FORMAT_GROUPED_OPTIONS } from "@/lib/constants/creative-format-options";
import CreatableSelectFormInput from "@/components/form/CreatableSelectFormInput";
import { CREATIVE_TAG_GROUPED_OPTIONS } from "@/lib/constants/creative-tags-options";
import { CREATIVE_FEATURE_GROUPED_OPTIONS } from "@/lib/constants/creative-features-options";
import CategorySelectFormInput from "@/components/form/CategorySelectFormInput";

const CreativeAddUpdate = ({ id }: { id?: number }) => {
  const {
    control,
    loading,
    fetching,
    success,
    setSuccess,
    reset,
    getValues,
    creative,
    addCreative,
    updateCreative,
    getCreativeById,
  } = useCreatives();

  const [activeTab, setActiveTab] = useState<"file" | "url">("file");

  useEffect(() => {
    if (!id) return;
    getCreativeById(id);
  }, [id, getCreativeById]);

  useEffect(() => {
    if (!creative) return;
    reset({
      title: creative.title ?? "",
      categoryId: creative.categoryId ?? 0,
      description: creative.description ?? "",
      type: creative.type ?? "IMAGE",
      format: creative.format ?? "STANDARD",
      fileUrl: creative.fileUrl ?? "",
      thumbnail: creative.thumbnail ?? "",
      durationInSeconds: creative.durationInSeconds ?? 0,
      width: creative.width ?? null,
      height: creative.height ?? null,
      fileSizeMB: creative.fileSizeMB ?? undefined,
      fileFile: undefined,
      thumbnailFile: undefined,
      price: (creative as any).price ?? 0,
      discount: creative.discount ?? 0,
    });
  }, [creative, reset]);

  if (id && fetching) {
    return <CreativeFormShimmer />;
  }

  return (
    <form onSubmit={id ? updateCreative : addCreative}>
      <AlertModal
        show={success}
        onClose={() => setSuccess(false)}
        title={id ? "Creative Updated!" : "Creative Created!"}
        message={
          id
            ? "Your creative has been successfully updated."
            : "Your creative has been successfully created."
        }
        type="success"
      />

      <Row>
        {/* LEFT SECTION */}
        <Col xl={7} lg={8}>
          <Card>
            <CardHeader>
              <CardTitle as="h4">
                {id ? "Update Creative" : "Creative Information"}
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                <Col lg={6}>
                  <TextFormInput
                    name="title"
                    label="Title"
                    placeholder="Product Launch Banner"
                    control={control}
                  />
                </Col>
                <Col lg={6}>
                  <SelectFormInput
                    name="type"
                    label="Creative Type"
                    control={control}
                    options={CREATIVE_TYPE_GROUPED_OPTIONS}
                  />
                </Col>

                <Col lg={12}>
                  <CategorySelectFormInput
                    type="creative"
                    subType="CREATIVE"
                    name="categoryId"
                    label="Select Category"
                    control={control}
                  />
                </Col>

                <Col lg={6}>
                  <SelectFormInput
                    name="format"
                    label="Creative Format"
                    control={control}
                    options={CREATIVE_FORMAT_GROUPED_OPTIONS}
                  />
                </Col>

                <Col lg={6}>
                  <TextFormInput
                    name="fileSizeMB"
                    type="number"
                    label="File Size (MB)"
                    placeholder="2.3"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={4}>
                  <TextFormInput
                    name="durationInSeconds"
                    type="number"
                    label="Duration (seconds)"
                    placeholder="15"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={4}>
                  <TextFormInput
                    name="price"
                    type="number"
                    label="Price"
                    placeholder="0"
                    control={control}
                    required={true}
                  />
                </Col>
                <Col lg={4}>
                  <TextFormInput
                    name="discount"
                    label="Discount"
                    type="number"
                    placeholder="eg. 5000"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={6}>
                  <TextFormInput
                    name="width"
                    type="number"
                    label="Width"
                    placeholder="1920"
                    control={control}
                    required={false}
                  />
                </Col>
                <Col lg={6}>
                  <TextFormInput
                    name="height"
                    type="number"
                    label="Height"
                    placeholder="1080"
                    control={control}
                    required={false}
                  />
                </Col>
                <Col lg={12}>
                  <CreatableSelectFormInput
                    name="features"
                    label="Creative Features"
                    control={control}
                    options={CREATIVE_FEATURE_GROUPED_OPTIONS}
                    isMulti
                    placeholder="Select or add creative features..."
                  />
                </Col>
                <Col lg={12}>
                  <CreatableSelectFormInput
                    name="tags"
                    label="Tags"
                    control={control}
                    options={CREATIVE_TAG_GROUPED_OPTIONS}
                    placeholder="Select or add tags..."
                    isMulti={true}
                  />
                </Col>

                <Col lg={12}>
                  <RichTextFormInput
                    name="description"
                    label="Description"
                    placeholder="Creative for product awareness campaign."
                    control={control}
                    minHeight={200}
                    height={250}
                  />
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>

        {/* RIGHT SECTION */}
        <Col xl={5} lg={6}>
          <Card>
            <CardBody>
              {/* Thumbnail */}
              <Controller
                name="thumbnailFile"
                control={control}
                render={({ field, fieldState }) => (
                  <ThumbnailUpload
                    title="Upload Thumbnail (optional)"
                    required={false}
                    value={field.value}
                    defaultUrl={id ? getValues("thumbnail") : undefined}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                  />
                )}
              />

              {/* File upload or URL */}
              <div className="mt-4">
                <ul className="nav nav-tabs mb-3">
                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${activeTab === "file" ? "active" : ""}`}
                      onClick={() => setActiveTab("file")}
                    >
                      Upload File
                    </button>
                  </li>

                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${activeTab === "url" ? "active" : ""}`}
                      onClick={() => setActiveTab("url")}
                    >
                      Enter File URL
                    </button>
                  </li>
                </ul>

                {activeTab === "file" && (
                  <Controller
                    name="fileFile"
                    control={control}
                    render={({ field, fieldState }) => (
                      <FileUpload
                        title="Upload Creative File"
                        type="design"
                        required={false}
                        defaultUrl={id ? getValues("fileUrl") : undefined}
                        onChange={field.onChange}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                )}

                {activeTab === "url" && (
                  <TextFormInput
                    name="fileUrl"
                    label="File URL"
                    placeholder="https://cdn.syroltech.com/banner.jpg"
                    control={control}
                    required={false}
                  />
                )}
              </div>
            </CardBody>

            <CardFooter className="bg-light-subtle d-flex justify-content-end gap-2">
              <Button
                variant="outline-secondary"
                disabled={loading}
                onClick={() => reset()}
              >
                Reset
              </Button>
              <Button
                disabled={loading}
                type="submit"
                style={{
                  backgroundColor: "#003380",
                  borderColor: "#003380",
                  color: "#ffffff",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.backgroundColor = "#002966";
                    e.currentTarget.style.borderColor = "#002966";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.backgroundColor = "#003380";
                    e.currentTarget.style.borderColor = "#003380";
                  }
                }}
              >
                {loading
                  ? "Please wait..."
                  : id
                    ? "Update Creative"
                    : "Upload Creative"}
              </Button>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default CreativeAddUpdate;
