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
import useCategories from "@/hooks/useCategories";
import ServiceFormShimmer from "./components/ServiceFormShimmer";
import { ServiceType } from "@/types/enums/service-type.enum";
import { SERVICE_FEATURES } from "@/lib/constants/service-features";
import { SERVICE_REQUIREMENTS } from "@/lib/constants/service-requirements";
import {
  PRICING_UNIT_OPTIONS,
  SERVICE_TYPE_GROUPED_OPTIONS,
  SERVICE_TYPE_GROUPS,
  formatLabel,
} from "@/lib/constants/service-options";
import { DELIVERY_FORMAT_GROUPED_OPTIONS } from "../../../../lib/constants/delivery-format-options";
import { SERVICE_COVERAGE_GROUPED_OPTIONS } from "../../../../lib/constants/service-coverage-options";
import { SERVICE_TAG_GROUPED_OPTIONS } from "@/lib/constants/service-tags-options";
import { DELIVERY_TIME_UNIT_OPTIONS } from "@/lib/constants/delivery-time-options";
import CategorySelectFormInput from "@/components/form/CategorySelectFormInput";
import { useAuthStore } from "@/store/auth.store";
import useUsers from "@/hooks/useUsers";

const ServiceAddUpdate = ({ id }: { id?: number }) => {
  const authenticatedUser = useAuthStore((state) => state.user);
  const isUgcCreator = authenticatedUser?.role === "UGC_CREATOR";

  const serviceTypeOptions = useMemo(() => {
    if (isUgcCreator) {
      return [
        {
          label: "Ugc Content",
          options: SERVICE_TYPE_GROUPS.UGC_CONTENT.map((type) => ({
            value: type,
            label: formatLabel(type),
          })),
        },
      ];
    }
    return SERVICE_TYPE_GROUPED_OPTIONS;
  }, [isUgcCreator]);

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
    watch,
  } = useServices();

  const userRole = authenticatedUser?.role;
  const isTalentManager = userRole === "TALENT_MANAGER";

  const { users: managedUsers, getUsers: getManagedUsers } = useUsers({ managerId: authenticatedUser?.id }, 100);

  useEffect(() => {
    if (isTalentManager && authenticatedUser?.id) {
      getManagedUsers();
    }
  }, [isTalentManager, authenticatedUser?.id, getManagedUsers]);

  const { categories, getCategories } = useCategories();

  useEffect(() => {
    getCategories();
  }, [getCategories]);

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
      categoryId: service.categoryId ?? 0,
      deliveryTime: service.deliveryTime ?? 1,
      deliveryTimeUnit: service.deliveryTimeUnit ?? "days",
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
      offeringType: service.offeringType ?? "",
      riderRequirements: service.riderRequirements ?? "",
      sampleTracks: service.sampleTracks ?? [],
      showReels: service.showReels ?? [],
      sampleTracksFiles: [],
      showReelsFiles: [],
    });
  }, [service, reset]);

  const isInfluencerOrCreator = ['INFLUENCER', 'CREATOR', 'ARTIST', 'UGC_CREATOR'].includes(userRole?.toUpperCase() || '');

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
              <Row className="g-2">
                {isTalentManager && !id && (
                  <Col lg={12}>
                    <SelectFormInput
                      name="userId"
                      label="Select Talent (Artist / Influencer)"
                      control={control}
                      options={managedUsers.map((u) => ({
                        value: String(u.id),
                        label: `${u.name} (${u.role})`,
                      }))}
                      placeholder="Choose artist or influencer"
                      required={true}
                      isSearchable
                    />
                  </Col>
                )}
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
                    options={serviceTypeOptions}
                    required={true}
                  />
                </Col>
                {isInfluencerOrCreator && (
                  <Col lg={6}>
                    <SelectFormInput
                      name="offeringType"
                      label="Offering Type"
                      control={control}
                      options={[
                        { value: "PHYSICAL_APPEARANCE", label: "Physical Appearance" },
                        { value: "DIGITAL_ENDORSEMENT", label: "Digital Endorsement" },
                        { value: "SPONSORED_CONTENT", label: "Sponsored Content" },
                      ]}
                      required={false}
                    />
                  </Col>
                )}
                <Col lg={12}>
                  <CategorySelectFormInput
                    type="service"
                    subType="SERVICE"
                    name="categoryId"
                    label="Select Category"
                    control={control}
                  />
                </Col>
                <Col lg={4}>
                  <TextFormInput
                    name="price"
                    label="Price"
                    type="number"
                    placeholder="25000"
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
                <Col lg={4}>
                  <SelectFormInput
                    name="pricingUnit"
                    label="Pricing Unit"
                    control={control}
                    options={PRICING_UNIT_OPTIONS}
                    required={true}
                  />
                </Col>
                <Col lg={6}>
                  <TextFormInput
                    name="deliveryTime"
                    label="Delivery Time"
                    type="number"
                    placeholder="e.g. 3"
                    control={control}
                    required={true}
                  />
                </Col>

                {/* DELIVERY TIME UNIT */}
                <Col lg={6}>
                  <SelectFormInput
                    name="deliveryTimeUnit"
                    label="Time Unit"
                    control={control}
                    options={DELIVERY_TIME_UNIT_OPTIONS}
                    required={true}
                  />
                </Col>
                <Col lg={3}>
                  <SelectFormInput
                    name="deliveryTimeUnit"
                    label="Time Unit"
                    control={control}
                    options={[
                      { value: "hours", label: "Hours" },
                      { value: "days", label: "Days" },
                      { value: "weeks", label: "Weeks" },
                      { value: "months", label: "Months" },
                    ]}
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
                  <CreatableSelectFormInput
                    name="deliveryFormats"
                    label="Delivery Formats"
                    control={control}
                    isMulti={true}
                    options={DELIVERY_FORMAT_GROUPED_OPTIONS}
                    required={false}
                  />
                </Col>
                <Col lg={12}>
                  <CreatableSelectFormInput
                    name="coverageAreas"
                    label="Coverage Areas"
                    control={control}
                    placeholder="Type and press enter to add areas..."
                    isMulti={true}
                    options={SERVICE_COVERAGE_GROUPED_OPTIONS}
                    required={false}
                  />
                </Col>
                <Col lg={12}>
                  <CreatableSelectFormInput
                    name="tags"
                    label="Tags"
                    control={control}
                    options={SERVICE_TAG_GROUPED_OPTIONS}
                    placeholder="Select or add tags..."
                    isMulti={true}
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
                    isDisabled={
                      !selectedType || availableRequirements.length === 0
                    }
                    placeholder={
                      !selectedType
                        ? "Select a service type first"
                        : availableRequirements.length === 0
                          ? "No requirements available"
                          : "Select requirements..."
                    }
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
                    required={true}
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
                {isInfluencerOrCreator && watch("offeringType") === "PHYSICAL_APPEARANCE" && (
                  <Col lg={12}>
                    <RichTextFormInput
                      name="riderRequirements"
                      label="Rider Requirements"
                      placeholder="Enter specific rider requirements..."
                      control={control}
                      minHeight={200}
                      height={250}
                      required={false}
                    />
                  </Col>
                )}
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

              {isInfluencerOrCreator && (
                <>
                  {/* Sample Tracks upload */}
                  <div className="mt-4">
                    <DropzoneFormInput
                      label="Sample Tracks"
                      text="Drop audio files here or click to upload."
                      helpText={
                        <span className="text-muted fs-13">
                          Upload up to 5 audio tracks
                        </span>
                      }
                      iconProps={{ icon: "bx:music", height: 36, width: 36 }}
                      showPreview
                      accept={{ "audio/*": [] }}
                      onFileUpload={(files) => setValue("sampleTracksFiles", files)}
                      maxFiles={5}
                    />
                  </div>

                  {/* Show Reels upload */}
                  <div className="mt-4">
                    <DropzoneFormInput
                      label="Show Reels"
                      text="Drop video files here or click to upload."
                      helpText={
                        <span className="text-muted fs-13">
                          Upload up to 3 video reels
                        </span>
                      }
                      iconProps={{ icon: "bx:video", height: 36, width: 36 }}
                      showPreview
                      accept={{ "video/*": [] }}
                      onFileUpload={(files) => setValue("showReelsFiles", files)}
                      maxFiles={3}
                    />
                  </div>
                </>
              )}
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
                    : "Upload Service"}
              </Button>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default ServiceAddUpdate;
