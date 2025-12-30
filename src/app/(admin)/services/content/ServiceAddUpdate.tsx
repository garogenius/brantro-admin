"use client";

import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Col,
  Row,
  Spinner,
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
import useServices from "@/hooks/useServices";
import ServiceFormShimmer from "./components/ServiceFormShimmer";

const ServiceAddUpdate = ({ id }: { id?: number }) => {
  const {
    addService,
    updateService,
    getServiceById,
    control,
    loading,
    fetching,
    success,
    setSuccess,
    reset,
    getValues,
    service,
  } = useServices();

  const [activeTab, setActiveTab] = useState<"file" | "url">("file");

  useEffect(() => {
    if (!id) return;
    getServiceById(id);
  }, [id, getServiceById]);

  useEffect(() => {
    if (!service) return;
    reset({
      title: service.title ?? "",
      description: service.description ?? "",
      type: service.type ?? "",
      price: service.price ?? 0,
      durationDays: service.durationDays ?? 0,
      sampleUrl: service.sampleUrl ?? "",
      thumbnail: service.thumbnail ?? "",
      tags: service.tags ?? "",
      sampleFile: undefined,
      thumbnailFile: undefined,
    });
  }, [service, reset]);

  if (id && fetching) {
    return <ServiceFormShimmer />;
  }

  return (
    <form onSubmit={id ? updateService : addService}>
      <AlertModal
        show={success}
        onClose={() => setSuccess(false)}
        title={id ? "Service Updated!" : "Service Created!"}
        message={id ? "Your service has been successfully updated." : "Your service has been successfully created."}
        type="success"
      />

      <Row>
        {/* LEFT SECTION */}
        <Col xl={7} lg={8}>
          <Card>
            <CardHeader>
              <CardTitle as="h4">{id ? "Update Service Information" : "Service Information"}</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-3">
                <Col lg={6}>
                  <TextFormInput name="title" label="Service Title" placeholder="Logo Design" control={control} />
                </Col>
                <Col lg={6}>
                  <SelectFormInput
                    name="type"
                    label="Type"
                    control={control}
                    options={[
                      { value: "LOGO_DESIGN", label: "Logo Design" },
                      { value: "BRANDING", label: "Branding" },
                      { value: "UI_UX", label: "UI/UX" },
                      { value: "WEB_DESIGN", label: "Web Design" },
                      { value: "OTHER", label: "Other" },
                    ]}
                  />
                </Col>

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

                <Col lg={6}>
                  <TextFormInput name="price" label="Price" type="number" placeholder="25000" control={control} />
                </Col>
                <Col lg={6}>
                  <TextFormInput
                    name="durationDays"
                    label="Duration (days)"
                    type="number"
                    placeholder="3"
                    control={control}
                  />
                </Col>

                <Col lg={12}>
                  <TextFormInput name="tags" label="Tags" placeholder="branding,logo,design" control={control} required={false} />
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

              {/* Sample Upload */}
              <div className="mt-4">
                <ul className="nav nav-tabs mb-3">
                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${activeTab === "file" ? "active" : ""}`}
                      onClick={() => setActiveTab("file")}
                    >
                      Upload Sample File
                    </button>
                  </li>

                  <li className="nav-item">
                    <button
                      type="button"
                      className={`nav-link ${activeTab === "url" ? "active" : ""}`}
                      onClick={() => setActiveTab("url")}
                    >
                      Enter Sample URL
                    </button>
                  </li>
                </ul>

                {activeTab === "file" && (
                  <Controller
                    name="sampleFile"
                    control={control}
                    render={({ field, fieldState }) => (
                      <FileUpload
                        title="Upload Sample File"
                        type="design"
                        required={false}
                        defaultUrl={id ? getValues("sampleUrl") : undefined}
                        onChange={field.onChange}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                )}

                {activeTab === "url" && (
                  <TextFormInput
                    name="sampleUrl"
                    label="Sample URL"
                    placeholder="https://dribbble.com/sample"
                    control={control}
                    required={false}
                  />
                )}
              </div>
            </CardBody>

            <CardFooter className="bg-light-subtle d-flex justify-content-end gap-2">
              <Button variant="outline-secondary" disabled={loading} onClick={() => reset()}>
                Reset
              </Button>
              <Button variant="primary" disabled={loading} type="submit">
                {loading ? "Please wait..." : id ? "Update Service" : "Create Service"}
              </Button>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default ServiceAddUpdate;
