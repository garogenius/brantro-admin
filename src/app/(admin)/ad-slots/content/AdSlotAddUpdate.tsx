"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Col,
  Row,
} from "react-bootstrap";
import { toast } from "react-toastify";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import CreatableSelectFormInput from "@/components/form/CreatableSelectFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import AlertModal from "@/components/AlertModal";
import useAdSlots from "@/hooks/useAdSlots";
import { NIGERIA_STATES } from "@/types/location.model";
import { NGStateAPI } from "@/lib/api/ngstate.api";
import AdSlotFormShimmer from "./components/AdSlotFormShimmer";
import { AD_SLOT_REQUIREMENTS } from "@/assets/data/ad-slot-requirements";
import { AD_SLOT_FEATURES } from "@/assets/data/ad-slot-features";
import { useAuthStore } from "@/store/auth.store";
import useUsers from "@/hooks/useUsers";

const AdSlotAddUpdate = ({ id }: { id?: number }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const userIdParam = searchParams.get("userId");
  const locationIdParam = searchParams.get("locationId");
  const locationNameParam = searchParams.get("locationName");

  const authenticatedUser = useAuthStore(state => state.user);
  const userRole = authenticatedUser?.role;
  const isAdmin = userRole === 'ADMIN' || userRole === 'SUPER_ADMIN';

  const {
    control,
    handleSubmit,
    addAdSlot,
    updateAdSlot,
    getAdSlotById,
    loading,
    fetching,
    success,
    setSuccess,
    reset,
    watch,
    setValue,
    getValues,
    adSlot,
  } = useAdSlots();

  const { users: managedUsers, getUsers: getManagedUsers } = useUsers({ managerId: authenticatedUser?.id }, 100);

  useEffect(() => {
    if (userRole === "TALENT_MANAGER" && authenticatedUser?.id) {
      getManagedUsers();
    }
  }, [userRole, authenticatedUser?.id, getManagedUsers]);

  const selectedUserId = watch("userId" as any);

  useEffect(() => {
    if (selectedUserId && userRole === "TALENT_MANAGER") {
      const selectedUser = managedUsers.find((u) => u.id === Number(selectedUserId));
      if (selectedUser) {
        setValue("partnerType", selectedUser.role as any);
      }
    }
  }, [selectedUserId, managedUsers, userRole, setValue]);

  const [customFeatureOptions, setCustomFeatureOptions] = useState<{ value: string; label: string }[]>([]);
  const [cityOptions, setCityOptions] = useState<{ value: string; label: string }[]>([]);
  
  const partnerTypeValue = watch("partnerType");

  // Get dynamic feature options merged with custom ones
  const featureOptions = [
    ...(AD_SLOT_FEATURES[partnerTypeValue as keyof typeof AD_SLOT_FEATURES] || []).map(f => ({ value: f, label: f })),
    ...customFeatureOptions
  ];

  // Load custom features from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("customFeatures");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCustomFeatureOptions(parsed);
        }
      }
    } catch (e) { }
  }, []);

  const handleCreateFeature = (inputValue: string) => {
    const newOption = { value: inputValue, label: inputValue };
    setCustomFeatureOptions((prev) => {
      const updated = [...prev, newOption];
      localStorage.setItem("customFeatures", JSON.stringify(updated));
      return updated;
    });
    const currentValues = watch("features") || [];
    setValue("features", [...currentValues, inputValue]);
  };

  // Set initial values from URL params or user role when creating
  useEffect(() => {
    if (!id) {
      // First check URL param, then fallback to user's active role if not admin
      if (typeParam) {
        setValue("partnerType", typeParam as any);
      } else if (!isAdmin && userRole) {
        setValue("partnerType", userRole as any);
      }

      if (userIdParam) {
        setValue("userId" as any, Number(userIdParam));
      }
      if (locationIdParam) {
        setValue("locationId" as any, Number(locationIdParam));
      }
    }
  }, [id, typeParam, userIdParam, locationIdParam, setValue, isAdmin, userRole]);

  // Auto-populate default fields for the selected role
  useEffect(() => {
    // Only set the drop-down option lists to rely on `partnerTypeValue` 
    // without automatically selecting all of them as pre-filled values.
  }, [partnerTypeValue, id, setValue, getValues]);

  // Fetch existing slot if editing
  useEffect(() => {
    if (id) {
      getAdSlotById(id);
    }
  }, [id, getAdSlotById]);

  // Populate form when slot data arrives
  useEffect(() => {
    if (!adSlot || !id) return;

    const platformValue = Array.isArray(adSlot.platforms)
      ? adSlot.platforms
      : adSlot.platforms
        ? [adSlot.platforms]
        : [];

    const contentTypeValue = Array.isArray(adSlot.contentTypes)
      ? adSlot.contentTypes
      : adSlot.contentTypes
        ? [adSlot.contentTypes]
        : [];

    reset({
      title: adSlot.title || "",
      partnerType: adSlot.partnerType || "",
      features: adSlot.features || [],
      platforms: platformValue,
      contentTypes: contentTypeValue,
      price: Number(adSlot.price) || 0,
      duration: adSlot.duration || "",
      maxRevisions: adSlot.maxRevisions || 1,
      coverageArea: adSlot.coverageArea || "",
      audienceSize: adSlot.audienceSize || "",
      timeWindow: adSlot.timeWindow || "",
      thumbnailUrl: adSlot.thumbnailUrl || "",
      adFormat: adSlot.adFormat || "",
      contentRequirements: adSlot.contentRequirements || [],
      selectedStates: Array.isArray(adSlot.selectedStates) ? adSlot.selectedStates : [],
      selectedCities: Array.isArray(adSlot.selectedCities) ? adSlot.selectedCities : [],
    });
  }, [adSlot, id, reset]);

  const coverageArea = watch("coverageArea");
  const selectedStateValues = watch("selectedStates");

  // Coverage area — dependent options
  useEffect(() => {
    if (coverageArea === "State") {
      setCityOptions(NIGERIA_STATES.map((s) => ({ value: s, label: s })));
    } else if (coverageArea === "City") {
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
      const uniqueCities = Array.from(
        new Map(allCities.map((city) => [city.value, city])).values()
      );
      setCityOptions(uniqueCities.sort((a, b) => a.label.localeCompare(b.label)));
    } catch (error) {
      console.error("Error loading cities:", error);
      setCityOptions([]);
    }
  };

  const getPageTitle = () => {
    if (id) return "Update Advertisement Slot";
    if (locationNameParam) return `Add Advertisement Slot to ${locationNameParam}`;
    if (typeParam === "BILLBOARD") return "Create Billboard Advertisement Slot";
    if (typeParam === "SCREEN") return "Create Screen Advertisement Slot";
    if (typeParam === "WALL") return "Create Wall Advertisement Slot";
    if (typeParam === "VEHICLE") return "Create Vehicle Advertisement Slot";
    return "Create Advertisement Slot";
  };

  const getDurationOptions = () => {
    if (partnerTypeValue === "BILLBOARD" || partnerTypeValue === "WALL" || partnerTypeValue === "VEHICLE") {
      return [
        { value: "Monthly", label: "Monthly" },
        { value: "Quarterly", label: "Quarterly" },
        { value: "Halfly", label: "Halfly" },
        { value: "Yearly", label: "Yearly" },
      ];
    }
    if (partnerTypeValue === "SCREEN") {
      return [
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
      ];
    }
    return [
      { value: "24hrs", label: "24 Hours" },
      { value: "48hrs", label: "48 Hours" },
      { value: "3days", label: "3 Days" },
      { value: "7days", label: "7 Days" },
      { value: "14days", label: "14 Days" },
      { value: "30days", label: "30 Days" },
      { value: "Permanent", label: "Permanent" },
      { value: "Other", label: "Other" },
    ];
  };

  const onUpdate = (values: any) => {
    if (id) updateAdSlot(id, values);
  };

  const onError = (errors: any) => {
    console.error("Form errors:", errors);
    const firstError = Object.values(errors)[0] as any;
    if (firstError?.message) {
      toast.error(firstError.message);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (id) {
      handleSubmit(onUpdate, onError)(e);
    } else {
      addAdSlot(e);
    }
  };

  if (id && fetching) {
    return <AdSlotFormShimmer />;
  }

  const showSocialFields =
    partnerTypeValue !== "BILLBOARD" &&
    partnerTypeValue !== "SCREEN" &&
    partnerTypeValue !== "WALL" &&
    partnerTypeValue !== "VEHICLE";

  return (
    <form onSubmit={onSubmit}>
      <Row>
        <AlertModal
          show={success}
          title={id ? "Advertisement Slot Updated" : "Advertisement Slot Created"}
          message={id ? "Advertisement slot updated successfully" : "Advertisement slot created successfully"}
          onClose={() => {
            setSuccess(false);
            const params = new URLSearchParams();
            if (typeParam) params.set('type', typeParam);
            if (userIdParam) params.set('userId', userIdParam);
            if (locationIdParam) params.set('locationId', locationIdParam);
            const queryString = params.toString();
            router.push(`/ad-slots${queryString ? `?${queryString}` : ''}`);
          }}
        />

        <Col xl={8} lg={8}>
          <Card className="border-0 shadow-sm mb-0">
            <CardHeader>
              <CardTitle as="h4" className="mb-0">
                {getPageTitle()}
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                {/* Title */}
                <Col md={12}>
                  <TextFormInput
                    control={control as any}
                    name="title"
                    label="Advertisement Slot Title"
                    placeholder="e.g. Premium Instagram Story Placement"
                    required={true}
                  />
                </Col>

                {/* Select Talent for Talent Manager */}
                {userRole === "TALENT_MANAGER" && !id && (
                  <Col md={6}>
                    <SelectFormInput
                      control={control as any}
                      name="userId"
                      label="Select Talent (Artist / Influencer)"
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

                {/* Partner Type */}
                {(isAdmin || !!id || userRole === "PRODUCER" || userRole === "TALENT_MANAGER") && (!typeParam || !!id) && (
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
                        { value: "VEHICLE", label: "Vehicle" },
                        { value: "UGC_CREATOR", label: "UGC Creator" },
                        { value: "CREATIVE_DESIGNER", label: "Creative Designer" },
                        { value: "EVENT_VENUE", label: "Event / Venue" },
                        { value: "PRODUCER", label: "Producer" },
                      ]}
                      placeholder="Select partner type"
                      required={true}
                      isDisabled={!isAdmin || (!!typeParam && !id) || userRole === "TALENT_MANAGER"}
                    />
                  </Col>
                )}

                {/* Price */}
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

                {/* Platforms & Content Types — only for social/influencer/producer types */}
                {showSocialFields && (
                  <>
                    <Col md={6}>
                      <SelectFormInput
                        control={control as any}
                        name="platforms"
                        label="Platforms / Distribution"
                        isMulti={true}
                        options={partnerTypeValue === "PRODUCER" ? [
                          { value: "Cinemas", label: "Cinemas" },
                          { value: "Netflix", label: "Netflix" },
                          { value: "Amazon Prime", label: "Amazon Prime" },
                          { value: "YouTube", label: "YouTube" },
                          { value: "TV Broadcast", label: "TV Broadcast" },
                          { value: "Showmax", label: "Showmax" },
                          { value: "Other Streaming", label: "Other Streaming" },
                        ] : partnerTypeValue === "RADIO_STATION" ? [
                          { value: "FM Radio", label: "FM Radio" },
                          { value: "AM Radio", label: "AM Radio" },
                          { value: "Online Radio", label: "Online Radio" },
                          { value: "Podcast", label: "Podcast" },
                          { value: "App Streaming", label: "App Streaming" },
                        ] : partnerTypeValue === "TV_STATION" ? [
                          { value: "Cable TV", label: "Cable TV" },
                          { value: "Satellite TV", label: "Satellite TV" },
                          { value: "Digital Terrestrial", label: "Digital Terrestrial" },
                          { value: "IPTV", label: "IPTV" },
                          { value: "YouTube", label: "YouTube" },
                          { value: "Streaming App", label: "Streaming App" },
                        ] : partnerTypeValue === "MEDIA_HOUSE" ? [
                          { value: "Print Magazine", label: "Print Magazine" },
                          { value: "Newspaper", label: "Newspaper" },
                          { value: "News Website", label: "News Website" },
                          { value: "Newsletter", label: "Newsletter" },
                          { value: "Social Media", label: "Social Media" },
                          { value: "Podcast", label: "Podcast" },
                        ] : [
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
                        label="Category / Content Types"
                        isMulti={true}
                        options={partnerTypeValue === "PRODUCER" ? [
                          { value: "Feature Film", label: "Feature Film" },
                          { value: "TV Series", label: "TV Series" },
                          { value: "Web Series", label: "Web Series" },
                          { value: "Documentary", label: "Documentary" },
                          { value: "Short Film", label: "Short Film" },
                          { value: "Music Video", label: "Music Video" },
                          { value: "Product Placement", label: "Product Placement" },
                          { value: "Brand Integration", label: "Brand Integration" },
                        ] : partnerTypeValue === "RADIO_STATION" ? [
                          { value: "Jingle", label: "Jingle" },
                          { value: "Live Interview", label: "Live Interview" },
                          { value: "Sponsorship", label: "Sponsorship" },
                          { value: "News Mention", label: "News Mention" },
                          { value: "Giveaway", label: "Giveaway" },
                          { value: "Spot Ad", label: "Spot Ad" },
                        ] : partnerTypeValue === "TV_STATION" ? [
                          { value: "Commercial Break", label: "Commercial Break" },
                          { value: "Program Sponsorship", label: "Program Sponsorship" },
                          { value: "Live Mention", label: "Live Mention" },
                          { value: "Product Placement", label: "Product Placement" },
                          { value: "Scroll Ad", label: "Scroll Ad" },
                          { value: "Interview Feature", label: "Interview Feature" },
                          { value: "Infomercial", label: "Infomercial" },
                        ] : partnerTypeValue === "MEDIA_HOUSE" ? [
                          { value: "Featured Article", label: "Featured Article" },
                          { value: "Press Release", label: "Press Release" },
                          { value: "Cover Story", label: "Cover Story" },
                          { value: "Banner Ad", label: "Banner Ad" },
                          { value: "Newsletter Feature", label: "Newsletter Feature" },
                          { value: "Social Media Post", label: "Social Media Post" },
                          { value: "Sponsored Post", label: "Sponsored Post" },
                        ] : [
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

                {/* Features */}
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

                {/* Content Requirements */}
                <Col md={12}>
                  <CreatableSelectFormInput
                    control={control as any}
                    name="contentRequirements"
                    label="Content Requirements"
                    isMulti={true}
                    options={(AD_SLOT_REQUIREMENTS[partnerTypeValue as keyof typeof AD_SLOT_REQUIREMENTS] || []).map((req: string) => ({
                      value: req,
                      label: req
                    }))}
                    placeholder="Add requirements (e.g. '30-60 seconds mention')"
                    required={false}
                    onCreateOption={(val) => {
                      const current = watch("contentRequirements") || [];
                      setValue("contentRequirements", [...current, val]);
                    }}
                  />
                </Col>

                {/* Description - last field */}
                <Col md={12}>
                  <RichTextFormInput
                    control={control as any}
                    name="description"
                    label="Description"
                    placeholder="Provide a detailed description of this advertisement slot..."
                    required={false}
                  />
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>

        <Col xl={4} lg={4}>
          <Card className="border-0 shadow-sm mb-3">
            <CardHeader>
              <CardTitle as="h5" className="mb-0">Settings & Audience</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                {/* Duration */}
                <Col md={12}>
                  <SelectFormInput
                    control={control as any}
                    name="duration"
                    label="Duration"
                    options={getDurationOptions()}
                    placeholder="Select duration"
                    required={true}
                  />
                </Col>

                {/* Audience Size */}
                <Col md={12}>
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
                      { value: "1M – 2M", label: "1M – 2M" },
                      { value: "2M – 5M", label: "2M – 5M" },
                      { value: "Above 5M", label: "Above 5M" },
                    ]}
                    placeholder="Select audience size"
                    required={true}
                  />
                </Col>

                {/* Time Window */}
                <Col md={12}>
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

                {/* Coverage Area */}
                <Col md={12}>
                  <SelectFormInput
                    control={control as any}
                    name="coverageArea"
                    label="Coverage Area"
                    options={[
                      { value: "Nationwide", label: "Nationwide" },
                      { value: "Global", label: "Global" },
                      { value: "State", label: "State" },
                      { value: "City", label: "City" },
                    ]}
                    placeholder="Select coverage area"
                    required={true}
                  />
                </Col>

                {/* State selector */}
                {coverageArea === "State" && (
                  <Col md={12}>
                    <SelectFormInput
                      control={control as any}
                      name="selectedStates"
                      label="Select States"
                      isMulti={true}
                      options={NIGERIA_STATES.map((s) => ({ value: s, label: s }))}
                      placeholder="Select state(s)"
                      required={true}
                    />
                  </Col>
                )}

                {/* City selector */}
                {coverageArea === "City" && (
                  <>
                    <Col md={12}>
                      <SelectFormInput
                        control={control as any}
                        name="selectedStates"
                        label="Select States"
                        isMulti={true}
                        options={NIGERIA_STATES.map((s) => ({ value: s, label: s }))}
                        placeholder="Select state(s)"
                        required={true}
                      />
                    </Col>
                    {cityOptions.length > 0 && (
                      <Col md={12}>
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
              </Row>
            </CardBody>
          </Card>
          <Card className="border-0 shadow-sm mt-3">
            <CardHeader>
              <CardTitle as="h5" className="mb-0">Publish</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                {/* Ad Format */}
                <Col md={12}>
                  <SelectFormInput
                    control={control as any}
                    name="adFormat"
                    label="Ad Format"
                    options={[
                      { value: "VIDEO", label: "Video" },
                      { value: "IMAGE", label: "Image" },
                      { value: "AUDIO", label: "Audio" },
                      { value: "LIVE", label: "Live" },
                      { value: "DISPLAY", label: "Display" },
                    ]}
                    placeholder="Select ad format"
                    required={false}
                  />
                </Col>

                {/* Max Revisions */}
                <Col md={12}>
                  <TextFormInput
                    control={control as any}
                    name="maxRevisions"
                    type="number"
                    label="Max Revisions"
                    placeholder="e.g. 1"
                    required={true}
                  />
                </Col>
              </Row>
            </CardBody>
            <CardFooter className="d-flex gap-2 justify-content-end bg-light-subtle">
              <Button
                variant="outline-secondary"
                disabled={loading}
                onClick={() => {
                  reset();
                  const params = new URLSearchParams();
                  if (typeParam) params.set('type', typeParam);
                  if (userIdParam) params.set('userId', userIdParam);
                  if (locationIdParam) params.set('locationId', locationIdParam);
                  const queryString = params.toString();
                  router.push(`/ad-slots${queryString ? `?${queryString}` : ''}`);
                }}
              >
                {id ? "Cancel" : "Reset"}
              </Button>
              <Button variant="primary" disabled={loading} type="submit">
                {loading
                  ? "Please wait..."
                  : id
                    ? "Update Advertisement Slot"
                    : "Create Advertisement Slot"}
              </Button>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default AdSlotAddUpdate;
