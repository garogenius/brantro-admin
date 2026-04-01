"use client";

import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import CategorySelectFormInput from "@/components/form/CategorySelectFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import CreatableSelectFormInput from "@/components/form/CreatableSelectFormInput";
import DropzoneFormInput from "@/components/form/DropzoneFormInput";
import ThumbnailUpload from "@/components/ThumbnailUpload";
import FileUpload from "@/components/FileUpload";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import AlertModal from "@/components/AlertModal";
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Row } from "react-bootstrap";
import useLocations from "@/hooks/useLocations";
import LocationFormShimmer from "./components/LocationFormShimmer";
import { LocationAPI } from "@/lib/api/location.api";
import { NIGERIA_STATES } from "@/types/location.model";

const LocationAddUpdate = ({ id }: { id?: number }) => {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const {
    addLocation,
    updateLocation,
    getLocationById,
    control,
    loading,
    fetching,
    success,
    setSuccess,
    reset,
    location,
    getValues,
    setValue,
  } = useLocations();

  // Country/State/City dependent selects
  const countryOptions = useState<{ label: string; value: string }[]>([]);
  const stateOptions = useState<{ label: string; value: string }[]>([]);
  const cityOptions = useState<{ label: string; value: string }[]>([]);

  const _countryOptions = countryOptions[0];
  const _stateOptions = stateOptions[0];
  const _cityOptions = cityOptions[0];
  const setCountryOptions = countryOptions[1];
  const setStateOptions = stateOptions[1];
  const setCityOptions = cityOptions[1];

  const country = useWatch({ control, name: "country" }) as string | undefined;
  const state = useWatch({ control, name: "state" }) as string | undefined;

  const currentType = useWatch({ control, name: "type" }) as string | undefined;

  const getClassOptions = (type: string) => {
    switch (type) {
      case "BILLBOARD":
        return [
          { value: "UNIPOLAR", label: "Unipolar" },
          { value: "GANTRY", label: "Gantry" },
          { value: "BACKLIT", label: "Backlit" },
          { value: "ROOFTOP", label: "Rooftop" },
          { value: "DIGITAL_BILLBOARD", label: "Digital Billboard" },
          { value: "STREET_POLE", label: "Street Pole" },
          { value: "BUS_SHELTER", label: "Bus Shelter" },
          { value: "LIGHTBOX", label: "Lightbox" },
        ];
      case "SCREEN":
        return [
          { value: "LED_SCREEN", label: "LED Screen" },
          { value: "LCD_SCREEN", label: "LCD Screen" },
          { value: "VIDEO_WALL", label: "Video Wall" },
          { value: "PROJECTION", label: "Projection Screen" },
          { value: "MALL_SCREEN", label: "Mall Screen" },
          { value: "ELEVATOR_SCREEN", label: "Elevator Screen" },
          { value: "AIRPORT_SCREEN", label: "Airport Screen" },
          { value: "STADIUM_SCREEN", label: "Stadium Screen" },
        ];
      case "WALL":
        return [
          { value: "PAINTED_WALL", label: "Painted Wall" },
          { value: "BUILDING_WRAP", label: "Building Wrap" },
          { value: "WALL_BANNER", label: "Wall Banner" },
        ];
      case "VEHICLE":
        return [
          { value: "BUS", label: "Bus" },
          { value: "TAXI", label: "Taxi" },
          { value: "KEKE", label: "Keke" },
          { value: "TRUCK", label: "Truck" },
          { value: "DELIVERY_BIKE", label: "Delivery Bike" },
          { value: "TRAIN", label: "Train" },
        ];
      default:
        return [];
    }
  };


  // Fetch countries once and default to Nigeria if creating
  useEffect(() => {
    const run = async () => {
      const options = await LocationAPI.listCountries();
      setCountryOptions(options);
      const currentCountry = getValues("country");
      if (!location && (!currentCountry || String(currentCountry).trim() === "")) {
        setValue("country", "Nigeria", { shouldValidate: true, shouldDirty: true });
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When country changes, fetch states and reset state/city
  useEffect(() => {
    if (!country) {
      setStateOptions([]);
      setCityOptions([]);
      return;
    }
    const run = async () => {
      setValue("state", "", { shouldValidate: true, shouldDirty: true });
      setValue("city", "", { shouldValidate: true, shouldDirty: true });
      // Instant fallback for Nigeria to ensure UX even if external API fails
      if (country === "Nigeria") {
        setStateOptions(NIGERIA_STATES.map((n) => ({ label: n, value: n })));
      }
      const options = await LocationAPI.listStates(country);
      if ((!options || options.length === 0) && country === "Nigeria") {
        setStateOptions(NIGERIA_STATES.map((n) => ({ label: n, value: n })));
      } else {
        setStateOptions(options);
      }
    };
    run();
  }, [country, setValue]);

  // When state changes, fetch cities
  useEffect(() => {
    if (!country || !state) {
      setCityOptions([]);
      return;
    }
    const run = async () => {
      setValue("city", "", { shouldValidate: true, shouldDirty: true });
      const options = await LocationAPI.listCities(country, state);
      setCityOptions(options);
    };
    run();
  }, [country, state, setValue]);

  useEffect(() => {
    if (!id) {
      if (typeParam) {
        setValue("type", typeParam);
      }
      return;
    };
    getLocationById(id);
  }, [id, getLocationById, typeParam, setValue]);

  useEffect(() => {
    if (!location) return;
    reset({
      title: location.title ?? "",
      type: (location.type as any) ?? "SCREEN",
      categoryId: location.categoryId ?? 0,
      description: location.description ?? "",
      features: location.features ?? "",
      address: location.address ?? "",
      city: location.city ?? "",
      state: location.state ?? "",
      country: location.country ?? "",
      baseRateAmount: location.baseRateAmount ?? "",
      rateUnit: (location.rateUnit as any) ?? "DAY",
      totalSlots: location.totalSlots ?? 0,
      estimatedReach: Array.isArray(location.estimatedReach) ? location.estimatedReach[0] : (location.estimatedReach ?? ""),
      thumbnail: location.thumbnail ?? "",
      latitude: location.latitude ?? null,
      longitude: location.longitude ?? null,
      videoClip: location.videoClip ?? null,
      gallery: location.gallery ?? null,
      specifications: location.specifications ?? null,
      baseRateAmount: location.baseRateAmount ?? 0,
    });
  }, [location, reset]);

  if (id && fetching) {
    return <LocationFormShimmer />;
  }

  const getPageTitle = () => {
    if (id) return "Update Location";
    if (typeParam === "BILLBOARD") return "Create or Upload Billboard";
    if (typeParam === "SCREEN") return "Create or Upload Digital Screen";
    if (typeParam === "WALL") return "Create or Upload Wall";

    if (typeParam === "VEHICLE") return "Create or Upload Vehicle Advertising";

    return "Create Location";
  };

  return (
    <form onSubmit={id ? updateLocation : addLocation}>
      <Row>
        <AlertModal
          show={success}
          title={id ? "Location Updated" : "Location Created"}
          message={id ? "Location updated successfully" : "Location created successfully"}
          onClose={() => setSuccess(false)}
        />

        <Col xl={7} lg={8}>
          <Card className="border-0 shadow-sm mb-0">
            <CardHeader>
              <CardTitle as="h4" className="mb-0">
                {getPageTitle()}
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-3">
                <Col md={12}>
                  <TextFormInput control={control} name="title" label="Title" placeholder="Wuse Billboard" />
                </Col>

                <Col md={6}>
                  <SelectFormInput
                    control={control}
                    name="type"
                    label="Type"
                    options={[
                      { label: "Billboard", value: "BILLBOARD" },
                      { label: "Screen", value: "SCREEN" },
                      { label: "Wall", value: "WALL" },

                      { label: "Vehicle Advertising", value: "VEHICLE" },

                    ]}
                    isDisabled={!!typeParam}
                  />
                </Col>

                <Col md={6}>

                  <SelectFormInput
                    control={control}
                    name="class"
                    label="Class"
                    options={getClassOptions(currentType || "SCREEN")}
                    placeholder="Select class"
                    required={false}
                  />
                </Col>

                <Col md={6}>
                  <CategorySelectFormInput control={control} name="categoryId" label="Category" type="location" />

                </Col>

                <Col md={6}>
                  <CreatableSelectFormInput
                    control={control as any}
                    name="coverageAreas"
                    label="Additional Coverage Areas"
                    isMulti={true}
                    options={[]} // No pre-defined options for custom areas
                    placeholder="Type and press enter (e.g. Wuse)"
                    required={false}
                  />
                </Col>

                <Col md={6}>
                  <TextFormInput
                    control={control as any}
                    name="estimatedReach"
                    type="number"
                    label="Estimated Reach"
                    placeholder="e.g. 500000"
                    required={false}
                  />
                </Col>

                <Col md={12}>
                  <RichTextFormInput
                    control={control}
                    name="description"
                    label="Description"
                    placeholder="Describe the location..."
                    minHeight={200}
                    height={250}
                  />
                </Col>

                <Col md={12}>
                  <TextFormInput control={control} name="features" label="Features" placeholder="Comma separated features" required={false} />
                </Col>

                <Col md={6}>
                  <SelectFormInput
                    control={control}
                    name="country"
                    label="Country"
                    options={_countryOptions}
                    placeholder="Select country"
                  />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control}
                    name="state"
                    label="State"
                    options={_stateOptions}
                    placeholder={country ? "Select state" : "Select country first"}
                    isDisabled={!country}
                  />
                </Col>

                <Col md={6}>
                  <SelectFormInput
                    control={control}
                    name="city"
                    label="City"
                    options={_cityOptions}
                    placeholder={state ? (_cityOptions.length ? "Select city" : "No cities found") : "Select state first"}
                    isDisabled={!state || _cityOptions.length === 0}
                  />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="address" label="Address" placeholder="Zone 6, Wuse" />
                </Col>

                <Col md={6}>
                  <TextFormInput control={control} name="baseRateAmount" type="number" label="Range Amount (₦)" placeholder="50000" />

                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control}
                    name="rateUnit"
                    label="Rate Unit"
                    options={[
                      { label: "Second", value: "SECOND" },
                      { label: "Minute", value: "MINUTE" },
                      { label: "Hour", value: "HOUR" },
                      { label: "Day", value: "DAY" },
                      { label: "Week", value: "WEEK" },
                      { label: "Month", value: "MONTH" },
                      { label: "Quarter", value: "QUARTER" },
                      { label: "Half Year", value: "HALF_YEAR" },
                      { label: "Year", value: "YEAR" },
                    ]}
                  />
                </Col>

                <Col md={12}>
                  <hr />
                  <h6 className="mb-3">Media Section</h6>
                </Col>

                <Col md={6}>
                  <DropzoneFormInput
                    label="Gallery"
                    text="Drop images here or click to upload."
                    helpText={<span className="text-muted fs-13">Upload 1 – 8 images</span>}
                    iconProps={{ icon: "bx:images", height: 36, width: 36 }}
                    showPreview
                    accept={{ "image/*": [] }}
                    onFileUpload={(files) => setValue("galleryFiles", files)}
                    maxFiles={8}
                  />
                </Col>

                <Col md={6}>
                  <DropzoneFormInput
                    label="Video Clip"
                    text="Drop video here or click to upload."
                    helpText={<span className="text-muted fs-13">Upload 1 short video</span>}
                    iconProps={{ icon: "bx:video-plus", height: 36, width: 36 }}
                    showPreview
                    accept={{ "video/*": [] }}
                    onFileUpload={(files) => setValue("videoClipFile", files[0])}
                    maxFiles={1}
                  />
                </Col>


              </Row>
            </CardBody>
            <CardFooter className="bg-light-subtle d-flex gap-2 justify-content-end">
              <Button variant="outline-secondary" disabled={loading} onClick={() => reset()}>
                Reset
              </Button>
              <Button variant="primary" disabled={loading} type="submit">
                {loading ? "Please wait..." : id ? "Update Location" : "Create Location"}
              </Button>
            </CardFooter>
          </Card>

          <Card className="border-0 shadow-sm mt-4">
            <CardHeader>
              <CardTitle as="h4" className="mb-0">Media & Specifications</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-3">
                <Col md={12}>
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
                </Col>
                <Col md={12}>
                  <RichTextFormInput
                    control={control}
                    name="specifications"
                    label="Specifications"
                    placeholder="Detail specifications like dimensions, visibility etc..."
                    minHeight={200}
                    height={250}
                  />
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>

        <Col xl={5} lg={6}>
          <Card>
            <CardBody>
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

              <div className="mt-4">
                <Row className="g-3">
                  <Col md={12}>
                    <TextFormInput control={control} name="totalSlots" label="Total Slots" type="number" placeholder="24" />
                  </Col>
                  <Col md={6}>
                    <TextFormInput control={control} name="latitude" label="Latitude" placeholder="Optional" required={false} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput control={control} name="longitude" label="Longitude" placeholder="Optional" required={false} />
                  </Col>
                </Row>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-light-subtle mt-3">
            <CardHeader className="border-0">
              <CardTitle as="h5" className="mb-0">
                Tips
              </CardTitle>
            </CardHeader>
            <CardBody>
              <ul className="mb-0 text-muted">
                <li>Provide a clear and concise title.</li>
                <li>Ensure rate amount and unit are accurate.</li>
                <li>Describe key features and exact address.</li>
              </ul>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default LocationAddUpdate;
