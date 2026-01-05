"use client";

import IconifyIcon from "@/components/wrappers/IconifyIcon";
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Col,
  Row,
  Spinner,
} from "react-bootstrap";

import ThumbnailUpload from "@/components/ThumbnailUpload";
import FileUpload from "@/components/FileUpload";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import CategorySelectFormInput from "@/components/form/CategorySelectFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import { useEffect, useState } from "react";
import TermsSection from "@/components/form/TermsSectionProps";
import { Controller } from "react-hook-form";
import AlertModal from "@/components/AlertModal";
import useTemplates from "@/hooks/useTemplates";

const TemplateAddUpdate = ({ id }: { id?: number }) => {
  const {
    addTemplate,
    updateTemplate,
    getTemplateById,
    control,
    loading,
    fetching,
    success,
    setSuccess,
    reset,
    getValues,
    template,
  } = useTemplates();
  const [activeTab, setActiveTab] = useState<"file" | "url">("file");
  const [videoTab, setVideoTab] = useState<"file" | "url">("file");

  useEffect(() => {
    if (!id) return;
    getTemplateById(id);
  }, [id]);

  useEffect(() => {
    if (!template) return;
    reset({
      title: template.title ?? "",
      description: template.description ?? "",
      categoryId: template.categoryId ?? 0,
      type: template.type ?? "",
      designUrl: template.designUrl ?? "",
      thumbnail: template.thumbnail ?? "",
      fileUrl: template.fileUrl ?? "",
      tags: template.tags ?? "",
      price: template.price ?? 0,
      discount: template.discount ?? 0,
      thumbnailFile: undefined,
      designFile: undefined,
    });
  }, [template, reset]);

  if (id && fetching) {
    return (
      <div className="d-flex justify-content-center align-items-center my-5 py-5">
        <Spinner variant="primary" />
      </div>
    );
  }

  if (id && !template) {
    return (
      <div className="alert alert-danger text-center my-5">
        Template not found or invalid ID.
      </div>
    );
  }

  return (
    <form onSubmit={template ? updateTemplate : addTemplate}>
      <AlertModal
        show={success}
        onClose={() => setSuccess(false)}
        title={id ? "Template Updated!" : "Template Uploaded!"}
        message={
          id
            ? "Your template has been successfully updated."
            : "Your template has been successfully added to Brantro."
        }
        type="success"
      />

      <Row>
        {/* LEFT SECTION */}
        <Col xl={7} lg={8}>
          {/* Template Info */}
          <Card>
            <CardHeader>
              <CardTitle as="h4">
                {id ? "Update Template Information" : "Template Information"}
              </CardTitle>
            </CardHeader>

            <CardBody>
              <Row>
                <Col lg={6}>
                  <TextFormInput
                    name="title"
                    label="Template Name"
                    placeholder="Enter template name"
                    control={control}
                  />
                </Col>

                <Col lg={6}>
                  <SelectFormInput
                    name="type"
                    label="Type"
                    control={control}
                    options={[
                      { value: "PSD", label: "PSD" },
                      { value: "PDF", label: "PDF" },
                      { value: "CANVA", label: "CANVA" },
                      { value: "AI", label: "AI" },
                      { value: "Other", label: "Other" },
                    ]}
                  />
                </Col>
              </Row>

              <Row>
                <Col lg={6}>
                  <CategorySelectFormInput
                    type="template"
                    name="categoryId"
                    label="Template Category"
                    control={control}
                  />
                </Col>

                <Col lg={6}>
                  <TextFormInput
                    name="tags"
                    label="Tags"
                    placeholder="Photoshop, Illustrator"
                    control={control}
                    required={false}
                  />
                </Col>
              </Row>

              <Row>
                <Col lg={12}>
                  <RichTextFormInput
                    name="description"
                    label="Description"
                    placeholder="Write a detailed description..."
                    control={control}
                    minHeight={200}
                    height={250}
                  />
                </Col>
              </Row>
            </CardBody>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle as="h4">Pricing Details</CardTitle>
            </CardHeader>

            <CardBody>
              <Row>
                <Col lg={6}>
                  <TextFormInput
                    name="price"
                    label="Price"
                    type="number"
                    control={control}
                    icon={<IconifyIcon icon="bx:dollar" />}
                    placeholder="0"
                    required={false}
                  />
                </Col>

                <Col lg={6}>
                  <TextFormInput
                    name="discount"
                    label="Discount"
                    type="number"
                    control={control}
                    icon={<IconifyIcon icon="bxs:discount" />}
                    placeholder="0"
                    required={false}
                  />
                </Col>
              </Row>
            </CardBody>
          </Card>

          {/* Additional Details */}
          <Card className="mt-3">
            <CardHeader>
              <CardTitle as="h4">Additional Details</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-3">
                <Col lg={12}>
                  <RichTextFormInput
                    name="features"
                    label="Features (optional)"
                    placeholder="e.g. Opening hours, demographic, estimated visitors..."
                    control={control}
                    minHeight={160}
                    height={200}
                    required={false}
                  />
                </Col>
                <Col lg={12}>
                  <RichTextFormInput
                    name="specifications"
                    label="Specifications (optional)"
                    placeholder="e.g. No of screens, Dimensions, Orientation, Content format, Audio support, Estimated plays..."
                    control={control}
                    minHeight={160}
                    height={220}
                    required={false}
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
                    title="Upload Thumbnail"
                    required={!id}
                    value={field.value}
                    defaultUrl={id ? getValues("thumbnail") : undefined}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                  />
                )}
              />

              {/* Design Upload */}
              <div className="mt-4">
                <ul className="nav nav-tabs mb-3">
                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${
                        activeTab === "file" ? "active" : ""
                      }`}
                      onClick={() => setActiveTab("file")}
                    >
                      Upload File
                    </button>
                  </li>

                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${
                        activeTab === "url" ? "active" : ""
                      }`}
                      onClick={() => setActiveTab("url")}
                    >
                      Enter Design URL
                    </button>
                  </li>
                </ul>

                {activeTab === "file" && (
                  <Controller
                    name="designFile"
                    control={control}
                    render={({ field, fieldState }) => (
                      <FileUpload
                        title="Upload Design File"
                        type="design"
                        required={!id}
                        defaultUrl={id ? getValues("fileUrl") : undefined}
                        onChange={field.onChange}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                )}

                {activeTab === "url" && (
                  <TextFormInput
                    name="designUrl"
                    label="Design URL"
                    placeholder="https://www.canva.com/design/example"
                    control={control}
                  />
                )}
              </div>

              {/* Video Clip Upload */}
              <div className="mt-4">
                <ul className="nav nav-tabs mb-3">
                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${
                        videoTab === "file" ? "active" : ""
                      }`}
                      onClick={() => setVideoTab("file")}
                    >
                      Upload Video Clip
                    </button>
                  </li>

                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${
                        videoTab === "url" ? "active" : ""
                      }`}
                      onClick={() => setVideoTab("url")}
                    >
                      Enter Video Clip URL
                    </button>
                  </li>
                </ul>

                {videoTab === "file" && (
                  <Controller
                    name="videoFile"
                    control={control}
                    render={({ field, fieldState }) => (
                      <FileUpload
                        title="Upload Video Clip (Optional)"
                        type="videos"
                        required={false}
                        defaultUrl={id ? getValues("videoClip") : undefined}
                        onChange={field.onChange}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                )}

                {videoTab === "url" && (
                  <TextFormInput
                    name="videoClip"
                    label="Video Clip URL (optional)"
                    placeholder="https://www.youtube.com/watch?v=example"
                    control={control}
                    required={false}
                  />
                )}
              </div>

              <TermsSection name="terms" required={true} />
            </CardBody>

            <CardFooter className="bg-light-subtle">
              <Row>
                <Col>
                  <button 
                    className="btn w-100" 
                    disabled={loading}
                    style={{ 
                      backgroundColor: '#003380',
                      borderColor: '#003380',
                      color: '#ffffff',
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.currentTarget.style.backgroundColor = '#002966';
                        e.currentTarget.style.borderColor = '#002966';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!loading) {
                        e.currentTarget.style.backgroundColor = '#003380';
                        e.currentTarget.style.borderColor = '#003380';
                      }
                    }}
                  >
                    <IconifyIcon icon="bxs:next" className="fs-18 text-white" />
                    {loading ? (
                      <div className="d-flex align-items-center justify-content-center gap-2">
                        <Spinner />
                        <span>
                          {id ? "Updating Template" : "Uploading Template"}
                        </span>
                      </div>
                    ) : id ? (
                      "Update Template"
                    ) : (
                      "Upload Template"
                    )}
                  </button>
                </Col>
              </Row>
            </CardFooter>
          </Card>
        </Col>

      </Row>
    </form>
  );
};

export default TemplateAddUpdate;
