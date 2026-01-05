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

interface UpdateAdSlotModalProps {
  show: boolean;
  slot: AdSlotModel | null;
  onHide: () => void;
}

const UpdateAdSlotModal: React.FC<UpdateAdSlotModalProps> = ({
  show,
  slot,
  onHide,
}) => {
  const { control, updateAdSlot, loading, success, setValue, reset, getValues, watch } = useAdSlots();
  const [cityOptions, setCityOptions] = useState<{ value: string; label: string }[]>([]);
  
  const coverageArea = watch("coverageArea");
  const selectedStateValues = watch("selectedStates");

  useEffect(() => {
    if (slot && show) {
      // Handle platform and contentType as arrays or strings
      const platformValue = Array.isArray(slot.platform) 
        ? slot.platform 
        : (slot.platform ? [slot.platform] : []);
      
      const contentTypeValue = Array.isArray(slot.contentType)
        ? slot.contentType
        : (slot.contentType ? [slot.contentType] : []);
      
      setValue("partnerType", slot.partnerType || "");
      setValue("platform", platformValue);
      setValue("contentType", contentTypeValue);
      setValue("price", Number(slot.price) || 0);
      setValue("duration", slot.duration || "");
      setValue("maxRevisions", slot.maxRevisions || 0);
      setValue("coverageArea", slot.coverageArea || "");
      setValue("audienceSize", slot.audienceSize || "");
      setValue("timeWindow", slot.timeWindow || "");
      
      // Handle selectedStates and selectedCities if they exist in the slot data
      // You may need to parse these from a string or get them from the API response
      if ((slot as any).selectedStates) {
        setValue("selectedStates", Array.isArray((slot as any).selectedStates) 
          ? (slot as any).selectedStates 
          : []);
      }
      if ((slot as any).selectedCities) {
        setValue("selectedCities", Array.isArray((slot as any).selectedCities)
          ? (slot as any).selectedCities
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
      reset();
      setCityOptions([]);
      onHide();
    }
  }, [success, show, onHide, reset]);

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
            <Col md={6}>
              <SelectFormInput
                control={control}
                name="partnerType"
                label="Partner Type"
                options={[
                  { value: "INFLUENCER", label: "INFLUENCER" },
                  { value: "UGC_CREATOR", label: "UGC_CREATOR" },
                  { value: "CREATOR", label: "CREATOR" },
                ]}
                placeholder="Select partner type"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control}
                name="platform"
                label="Platform"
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
                control={control}
                name="contentType"
                label="Content Type"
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

            <Col md={6}>
              <TextFormInput
                control={control}
                name="price"
                type="number"
                label="Price (NGN)"
                placeholder="e.g. 50000"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control}
                name="duration"
                label="Duration"
                options={[
                  { value: "24hrs", label: "24 Hours" },
                  { value: "48hrs", label: "48 Hours" },
                  { value: "3days", label: "3 Days" },
                  { value: "7days", label: "7 Days" },
                  { value: "14days", label: "14 Days" },
                  { value: "30days", label: "30 Days" },
                ]}
                placeholder="Select duration"
                required={true}
              />
            </Col>

            <Col md={6}>
              <TextFormInput
                control={control}
                name="maxRevisions"
                type="number"
                label="Max Revisions"
                placeholder="e.g. 1"
                required={true}
              />
            </Col>

            <Col md={6}>
              <SelectFormInput
                control={control}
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
                  control={control}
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
                    control={control}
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
                      control={control}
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
                control={control}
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
                control={control}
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
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#002966';
              e.currentTarget.style.borderColor = '#002966';
            }}
            onMouseLeave={(e) => {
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

