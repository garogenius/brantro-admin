"use client";

import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import Spinner from "@/components/Spinner";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import useAdSlots from "@/hooks/useAdSlots";
import { AdSlotModel } from "@/types/ad-slot.model";
import { NIGERIA_STATES } from "@/types/location.model";
import { NGStateAPI } from "@/lib/api/ngstate.api";
import CreatableSelectFormInput from "@/components/form/CreatableSelectFormInput";
import ThumbnailUpload from "@/components/ThumbnailUpload";
import { Controller } from "react-hook-form";

interface UpdateAdSlotModalProps {
  show: boolean;
  slot: AdSlotModel | null;
  onHide: () => void;
  onSuccess?: () => void;
}

const UpdateAdSlotModal: React.FC<UpdateAdSlotModalProps> = ({
  show,
  slot,
  onHide,
  onSuccess,
}) => {
  const { control, updateAdSlot, loading, success, setValue, reset, getValues, watch } = useAdSlots();
  const [cityOptions, setCityOptions] = useState<{ value: string; label: string }[]>([]);

  const coverageArea = watch("coverageArea");
  const selectedStateValues = watch("selectedStates");
  const type = watch("partnerType");

  const [featureOptions, setFeatureOptions] = useState<{ value: string; label: string }[]>([
    { value: "Link in Bio", label: "Link in Bio" },
    { value: "Swipe Up", label: "Swipe Up" },
    { value: "Shoutout", label: "Shoutout" },
    { value: "Tagged Post", label: "Tagged Post" },
    { value: "Product Integration", label: "Product Integration" },
  ]);

  // Load custom features from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("customFeatures");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setFeatureOptions((prev) => {
            const newOpts = [...prev];
            parsed.forEach((p) => {
              if (!newOpts.find((o) => o.value === p.value)) {
                newOpts.push(p);
              }
            });
            return newOpts;
          });
        }
      }
    } catch (e) { }
  }, []);

  const handleCreateFeature = (inputValue: string) => {
    const newOption = { value: inputValue, label: inputValue };
    setFeatureOptions((prev) => {
      const updated = [...prev, newOption];
      // Save to local storage
      const customOnly = updated.filter(
        (o) =>
          !["Link in Bio", "Swipe Up", "Shoutout", "Tagged Post", "Product Integration"].includes(
            o.value
          )
      );
      localStorage.setItem("customFeatures", JSON.stringify(customOnly));
      return updated;
    });
    const currentValues = watch("features") || [];
    setValue("features", [...currentValues, inputValue]);
  };

  useEffect(() => {
    if (slot && show) {
      // Handle platforms and contentTypes as arrays or strings
      const platformValue = Array.isArray(slot.platforms)
        ? slot.platforms
        : (slot.platforms ? [slot.platforms] : []);

      const contentTypeValue = Array.isArray(slot.contentTypes)
        ? slot.contentTypes
        : (slot.contentTypes ? [slot.contentTypes] : []);

      setValue("title", slot.title || "");
      setValue("partnerType", slot.partnerType || "");
      setValue("features", slot.features || []);
      setValue("platforms", platformValue);
      setValue("contentTypes", contentTypeValue);
      setValue("price", Number(slot.price) || 0);
      setValue("duration", slot.duration || "");
      setValue("maxRevisions", slot.maxRevisions || 0);
      setValue("coverageArea", slot.coverageArea || "");
      setValue("audienceSize", slot.audienceSize || "");
      setValue("timeWindow", slot.timeWindow || "");
      setValue("thumbnailUrl", slot.thumbnailUrl || "");

      // Handle selectedStates and selectedCities if they exist in the slot data
      if (slot.selectedStates) {
        setValue("selectedStates", Array.isArray(slot.selectedStates)
          ? slot.selectedStates
          : []);
      }
      if (slot.selectedCities) {
        setValue("selectedCities", Array.isArray(slot.selectedCities)
          ? slot.selectedCities
          : []);
      }
    }
  }, [slot, show, setValue]);

  useEffect(() => {
    if (coverageArea === "State") {
      // Load Nigerian states
      const states = NIGERIA_STATES.map(state => ({ value: state, label: state }));
      setCityOptions(states);
    } else if (coverageArea === "City") {
      // Load cities based on selected states
      if (selectedStateValues && selectedStateValues.length > 0) {
        loadCitiesForStates(selectedStateValues);
      } else {
        setCityOptions([]);
      }
    } else {
      setCityOptions([]);
    }
  }, [coverageArea, selectedStateValues]);

  const loadCitiesForStates = async (states: string[]) => {
    try {
      const allCities: { value: string; label: string }[] = [];
      for (const state of states) {
        const cities = await NGStateAPI.listCities("Nigeria", state);
        allCities.push(...cities);
      }
      // Remove duplicates
      const uniqueCities = Array.from(
        new Map(allCities.map(city => [city.value, city])).values()
      );
      setCityOptions(uniqueCities.sort((a, b) => a.label.localeCompare(b.label)));
    } catch (error) {
      console.error("Error loading cities:", error);
      setCityOptions([]);
    }
  };

  useEffect(() => {
    if (success && show) {
      onSuccess?.();
      reset();
      setCityOptions([]);
      onHide();
    }
  }, [success, show, onHide, reset, onSuccess]);

  const handleHide = () => {
    if (!loading) {
      reset();
      onHide();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slot) return;

    const values = getValues();
    await updateAdSlot(slot.id, values);
  };

  if (!slot) return null;

  return (
    <Modal show={show} onHide={handleHide} centered size="lg">
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton={!loading}>
          <Modal.Title className="fs-5">Update Ad Slot</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={12}>
              <TextFormInput
                control={control as any}
                name="title"
                label="Ad Slot Title"
                placeholder="e.g. Premium Instagram Story Placement"
                required={true}
              />
            </Col>

            <Col md={12}>
              <Form.Label>Thumbnail (Optional)</Form.Label>
              <Controller
                name="thumbnailFile"
                control={control as any}
                render={({ field, fieldState }) => (
                  <ThumbnailUpload
                    title="Upload Thumbnail"
                    required={false}
                    value={field.value}
                    defaultUrl={getValues("thumbnailUrl") as string | undefined}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control as any}
                name="partnerType"
                label="Partner Type"
                options={[
                  { value: "INFLUENCER", label: "Influencer" },
                  { value: "ARTIST", label: "Artist" },
                  { value: "RADIO_STATION", label: "Radio Station" },
                  { value: "TV_STATION", label: "TV Station" },
                  { value: "MEDIA_HOUSE", label: "Media House" },
                  { value: "SCREEN", label: "Screen" },
                  { value: "BILLBOARD", label: "Billboard" },
                  { value: "WALL", label: "Wall" },
                ]}
                placeholder="Select partner type"
                required={true}
              />
            </Col>

            {type !== "BILLBOARD" && type !== "SCREEN" && type !== "WALL" && (
              <>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name="platforms"
                    label="Platforms"
                    isMulti={true}
                    options={[
                      { value: "Instagram", label: "Instagram" },
                      { value: "TikTok", label: "TikTok" },
                      { value: "YouTube", label: "YouTube" },
                      { value: "X (Twitter)", label: "X (Twitter)" },
                      { value: "Facebook", label: "Facebook" },
                      { value: "Snapchat", label: "Snapchat" },
                    ]}
                    placeholder="Select platform(s)"
                    required={true}
                  />
                </Col>

                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name="contentTypes"
                    label="Content Types"
                    isMulti={true}
                    options={[
                      { value: "Post", label: "Post" },
                      { value: "Story", label: "Story" },
                      { value: "Reel", label: "Reel" },
                      { value: "Short Video", label: "Short Video" },
                      { value: "Long Video", label: "Long Video" },
                      { value: "Livestream", label: "Livestream" },
                      { value: "Product Review", label: "Product Review" },
                      { value: "Brand Mention", label: "Brand Mention" },
                      { value: "Giveaway", label: "Giveaway" },
                    ]}
                    placeholder="Select content type(s)"
                    required={true}
                  />
                </Col>
              </>
            )}

            <Col md={6}>
              <CreatableSelectFormInput
                control={control as any}
                name="features"
                label="Features"
                isMulti={true}
                options={featureOptions}
                placeholder="Select or enter feature(s)"
                required={true}
                onCreateOption={handleCreateFeature}
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control as any}
                name="price"
                type="number"
                label="Price (NGN)"
                placeholder="e.g. 50000"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control as any}
                name="duration"
                label="Duration"
                options={
                  type === "BILLBOARD" || type === "WALL" ? [
                    { value: "Monthly", label: "Monthly" },
                    { value: "Quarterly", label: "Quarterly" },
                    { value: "Halfly", label: "Halfly" },
                    { value: "Yearly", label: "Yearly" },
                  ] : type === "SCREEN" ? [
                    { value: "15 Secs", label: "15 Secs" },
                    { value: "30 Secs", label: "30 Secs" },
                    { value: "45 Secs", label: "45 Secs" },
                    { value: "1 Minute", label: "1 Minute" },
                    { value: "2 Minute", label: "2 Minute" },
                    { value: "3 Minute", label: "3 Minute" },
                    { value: "4 Minute", label: "4 Minute" },
                    { value: "5 Minute", label: "5 Minute" },
                    { value: "10 Minute", label: "10 Minute" },
                    { value: "15 Minute", label: "15 Minute" },
                    { value: "30 Minute", label: "30 Minute" },
                    { value: "Hourly", label: "Hourly" },
                    { value: "Daily", label: "Daily" },
                    { value: "Weekly", label: "Weekly" },
                    { value: "Monthly", label: "Monthly" },
                    { value: "Quarterly", label: "Quarterly" },
                    { value: "Halfly", label: "Halfly" },
                    { value: "Yearly", label: "Yearly" },
                  ] : [
                    { value: "24hrs", label: "24 Hours" },
                    { value: "48hrs", label: "48 Hours" },
                    { value: "3days", label: "3 Days" },
                    { value: "7days", label: "7 Days" },
                    { value: "14days", label: "14 Days" },
                    { value: "30days", label: "30 Days" },
                    { value: "Permanent", label: "Permanent" },
                    { value: "Other", label: "Other" },
                  ]
                }
                placeholder="Select duration"
                required={true}
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control as any}
                name="maxRevisions"
                type="number"
                label="Max Revisions"
                placeholder="e.g. 1"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control as any}
                name="coverageArea"
                label="Coverage Area"
                options={[
                  { value: "Nationwide", label: "Nationwide" },
                  { value: "Global", label: "Global" },
                  { value: "State", label: "State (e.g. Lagos)" },
                  { value: "City", label: "City (e.g. Abuja)" },
                ]}
                placeholder="Select coverage area"
                required={true}
              />
            </Col>

            {coverageArea === "State" && (
              <Col md={6}>
                <SelectFormInput
                  control={control as any}
                  name="selectedStates"
                  label="Select States"
                  isMulti={true}
                  options={NIGERIA_STATES.map(state => ({ value: state, label: state }))}
                  placeholder="Select state(s)"
                  required={true}
                />
              </Col>
            )}

            {coverageArea === "City" && (
              <>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name="selectedStates"
                    label="Select States (to load cities)"
                    isMulti={true}
                    options={NIGERIA_STATES.map(state => ({ value: state, label: state }))}
                    placeholder="Select state(s) first"
                    required={true}
                  />
                </Col>
                {cityOptions.length > 0 && (
                  <Col md={6}>
                    <SelectFormInput
                      control={control as any}
                      name="selectedCities"
                      label="Select Cities"
                      isMulti={true}
                      options={cityOptions}
                      placeholder="Select city(ies)"
                      required={true}
                    />
                  </Col>
                )}
              </>
            )}

            <Col md={6}>
              <SelectFormInput
                control={control as any}
                name="audienceSize"
                label="Audience Size"
                options={[
                  { value: "Below 10k", label: "Below 10k" },
                  { value: "10k – 50k", label: "10k – 50k" },
                  { value: "50k – 100k", label: "50k – 100k" },
                  { value: "100k – 500k", label: "100k – 500k" },
                  { value: "500k – 1M", label: "500k – 1M" },
                  { value: "Above 1M", label: "Above 1M" },
                ]}
                placeholder="Select audience size"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control as any}
                name="timeWindow"
                label="Time Window"
                options={[
                  { value: "Anytime", label: "Anytime" },
                  { value: "Weekdays", label: "Weekdays" },
                  { value: "Weekends", label: "Weekends" },
                  { value: "Prime-time", label: "Prime-time" },
                  { value: "Campaign-specific", label: "Campaign-specific" },
                ]}
                placeholder="Select time window"
                required={true}
              />
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer className="justify-content-end">
          <Button variant="light" onClick={handleHide} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: '#003380',
              borderColor: '#003380',
              color: '#ffffff',
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
              e.currentTarget.style.backgroundColor = '#002966';
              e.currentTarget.style.borderColor = '#002966';
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
              e.currentTarget.style.backgroundColor = '#003380';
              e.currentTarget.style.borderColor = '#003380';
            }}
          >
            {loading && <Spinner />}
            Update Slot
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default UpdateAdSlotModal;


