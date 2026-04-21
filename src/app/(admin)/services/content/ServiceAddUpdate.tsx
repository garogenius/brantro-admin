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
import { useEffect, useState, useMemo } from "react";
import { Controller, useWatch } from "react-hook-form";
import AlertModal from "@/components/AlertModal";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import MultiSelectFormInput from "@/components/form/MultiSelectFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import DropzoneFormInput from "@/components/form/DropzoneFormInput";
import CreatableSelectFormInput from "@/components/form/CreatableSelectFormInput";
import ThumbnailUpload from "@/components/ThumbnailUpload";
import FileUpload from "@/components/FileUpload";
import useServices from "@/hooks/useServices";
import ServiceFormShimmer from "./components/ServiceFormShimmer";
import { ServiceType } from "@/types/enums/service-type.enum";
import { SERVICE_FEATURES } from "@/lib/constants/service-features";
import { SERVICE_REQUIREMENTS } from "@/lib/constants/service-requirements";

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
    setValue,
    service,
  } = useServices();

  const [activeTab, setActiveTab] = useState<"file" | "url">("file");

  // Watch the service type to filter features and requirements
  const selectedType = useWatch({ control, name: "type" }) as
    | ServiceType
    | string;

  // Get filtered features and requirements based on selected type
  const availableFeatures = useMemo(() => {
    if (
      !selectedType ||
      !Object.values(ServiceType).includes(selectedType as ServiceType)
    ) {
      return [];
    }
    return SERVICE_FEATURES[selectedType as ServiceType] || [];
  }, [selectedType]);

  const availableRequirements = useMemo(() => {
    if (
      !selectedType ||
      !Object.values(ServiceType).includes(selectedType as ServiceType)
    ) {
      return [];
    }
    return SERVICE_REQUIREMENTS[selectedType as ServiceType] || [];
  }, [selectedType]);

  useEffect(() => {
    if (!id) return;
    getServiceById(id);
  }, [id, getServiceById]);

  // Reset features and requirements when type changes
  useEffect(() => {
    if (!selectedType) {
      setValue("features", []);
      setValue("requirements", []);
    }
  }, [selectedType, setValue]);

  useEffect(() => {
    if (!service) return;
    reset({
      title: service.title ?? "",
      description: service.description ?? "",
      type: service.type ?? "",
      price: service.price ?? 0,
      discount: service.discount ?? null,
      pricingUnit: service.pricingUnit ?? "",
      deliveryDays: service.deliveryDays ?? 0,
      revisionCount: service.revisionCount ?? null,
      deliveryFormats: service.deliveryFormats ?? [],
      features: service.features ?? [],
      requirements: service.requirements ?? [],
      sampleUrl: service.sampleUrl ?? "",
      thumbnail: service.thumbnail ?? "",
      gallery: service.gallery ?? [],
      specifications: service.specifications ?? "",
      coverageAreas: service.coverageAreas ?? [],
      estimatedReach: service.estimatedReach ?? 0,
      tags: Array.isArray(service.tags)
        ? service.tags.join(", ")
        : service.tags || "",
      sampleFile: undefined,
      thumbnailFile: undefined,
      galleryFiles: [],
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
        message={
          id
            ? "Your service has been successfully updated."
            : "Your service has been successfully created."
        }
        type="success"
      />

      <Row>
        {/* LEFT SECTION */}
        <Col xl={7} lg={8}>
          <Card>
            <CardHeader>
              <CardTitle as="h4">
                {id ? "Update Service Information" : "Service Information"}
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-3">
                <Col lg={6}>
                  <TextFormInput
                    name="title"
                    label="Service Title"
                    placeholder="Logo Design"
                    control={control}
                  />
                </Col>
                <Col lg={6}>
                  <SelectFormInput
                    name="type"
                    label="Type"
                    control={control}
                    options={Object.values(ServiceType).map((value) => ({
                      value,
                      label: value
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase()),
                    }))}
                    required={true}
                  />
                </Col>

                <Col lg={4}>
                  <TextFormInput name="price" label="Price" type="number" placeholder="25000" control={control} required={true} />
                </Col>
                <Col lg={4}>
                  <TextFormInput
                    name="discount"
                    label="Discount"
                    type="number"
                    placeholder="5000"
                    control={control}
                    required={false}
                  />
                </Col>
                <Col lg={4}>
                  <TextFormInput
                    name="pricingUnit"
                    label="Pricing Unit"
                    placeholder="per video"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={6}>
                  <TextFormInput
                    name="deliveryDays"
                    label="Delivery Days"
                    type="number"
                    placeholder="3"
                    control={control}
                    required={true}
                  />
                </Col>
                <Col lg={6}>
                  <TextFormInput
                    name="revisionCount"
                    label="Revision Count"
                    type="number"
                    placeholder="1"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={6}>
                  <MultiSelectFormInput
                    name="deliveryFormats"
                    label="Delivery Formats"
                    control={control}
                    options={[
                      { value: "MP4", label: "MP4" },
                      { value: "MOV", label: "MOV" },
                      { value: "AVI", label: "AVI" },
                      { value: "PNG", label: "PNG" },
                      { value: "JPG", label: "JPG" },
                      { value: "PDF", label: "PDF" },
                      { value: "AI", label: "AI" },
                      { value: "PSD", label: "PSD" },
                      { value: "Figma", label: "Figma" },
                    ]}
                    required={false}
                  />
                </Col>

                <Col lg={6}>
                  <CreatableSelectFormInput
                    name="coverageAreas"
                    label="Coverage Areas"
                    control={control}
                    placeholder="Type and press enter to add areas..."
                    isMulti={true}
                    options={[]}
                    required={false}
                  />
                </Col>

                <Col lg={6}>
                  <TextFormInput
                    name="estimatedReach"
                    label="Estimated Reach"
                    type="number"
                    placeholder="e.g. 50000"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={12}>
                  <TextFormInput
                    name="tags"
                    label="Tags (comma-separated)"
                    placeholder="ugc, tiktok, review, video"
                    control={control}
                    required={false}
                  />
                </Col>

                <Col lg={12}>
                  <MultiSelectFormInput
                    name="features"
                    label="Features"
                    control={control}
                    options={availableFeatures.map((f) => ({
                      value: f,
                      label: f,
                    }))}
                    required={false}
                    isDisabled={!selectedType || availableFeatures.length === 0}
                    placeholder={
                      !selectedType
                        ? "Select a service type first"
                        : availableFeatures.length === 0
                          ? "No features available"
                          : "Select features..."
                    }
                  />
                </Col>

                <Col lg={12}>
                  <MultiSelectFormInput
                    name="requirements"
                    label="Requirements"
                    control={control}
                    options={availableRequirements.map((r) => ({
                      value: r,
                      label: r,
                    }))}
                    required={false}
                    isDisabled={!selectedType || availableRequirements.length === 0}
                    placeholder={!selectedType ? "Select a service type first" : availableRequirements.length === 0 ? "No requirements available" : "Select requirements..."}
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
                    required={false}
                  />
                </Col>

                <Col lg={12}>
                  <RichTextFormInput
                    name="specifications"
                    label="Specifications"
                    placeholder="Enter detailed specifications..."
                    control={control}
                    minHeight={200}
                    height={250}
                    required={false}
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
                      required={false}
                  />
                </Col>

                <Col lg={12}>
                  <RichTextFormInput
                    name="specifications"
                    label="Specifications"
                    placeholder="Enter detailed specifications..."
                    control={control}
                    minHeight={200}
                    height={250}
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

              {/* Gallery upload */}
              <div className="mt-4">
                <DropzoneFormInput
                  label="Gallery"
                  text="Drop images here or click to upload."
                  helpText={
                    <span className="text-muted fs-13">
                      Upload up to 8 images
                    </span>
                  }
                  iconProps={{ icon: "bx:images", height: 36, width: 36 }}
                  showPreview
                  accept={{ "image/*": [] }}
                  onFileUpload={(files) => setValue("galleryFiles", files)}
                  maxFiles={8}
                />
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
                variant="primary"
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
                    ? "Update Service"
                    : "Create Service"}
              </Button>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default ServiceAddUpdate;
