"use client";

import { Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Row, Button } from "react-bootstrap";
import { useEffect, useMemo, useState } from "react";
import { Controller } from "react-hook-form";
import AlertModal from "@/components/AlertModal";
import TextFormInput from "@/components/form/TextFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import RichTextFormInput from "@/components/form/RichTextFormInput";
import useCampaigns from "@/hooks/useCampaigns";
import MultiSelectFormInput from "@/components/form/MultiSelectFormInput";
import { UserAPI } from "@/lib/api/user.api";
import { LocationAPI } from "@/lib/api/location.api";
import { CreativeAPI } from "@/lib/api/creative.api";

const CampaignAddUpdate = ({ id }: { id?: number }) => {
  const {
    control,
    loading,
    fetching,
    success,
    setSuccess,
    reset,
    getValues,
    campaign,
    addCampaign,
    updateCampaign,
    getCampaignById,
  } = useCampaigns();

  const [advertiserOptions, setAdvertiserOptions] = useState<{ value: number; label: string }[]>([]);
  const [screenOptions, setScreenOptions] = useState<{ value: number; label: string }[]>([]);
  const [creativeOptions, setCreativeOptions] = useState<{ value: number; label: string }[]>([]);

  useEffect(() => {
    if (!id) return;
    getCampaignById(id);
  }, [id, getCampaignById]);

  useEffect(() => {
    if (!campaign) return;
    reset({
      title: campaign.title ?? "",
      description: campaign.description ?? "",
      objective: campaign.objective ?? "",
      type: campaign.type ?? "STANDARD",
      rateUnit: campaign.rateUnit ?? "DAILY",
      rateAmount: campaign.rateAmount ?? 0,
      startDate: campaign.startDate?.substring(0, 10) ?? "",
      endDate: campaign.endDate?.substring(0, 10) ?? "",
      totalBudget: campaign.totalBudget ?? undefined,
      advertiserId: campaign.userId ?? undefined,
      // input helpers (will be parsed on submit)
      screenIdsInput: (campaign as any)?.screenIds?.join(", ") ?? "",
      creativeIdsInput: (campaign as any)?.creativeIds?.join(", ") ?? "",
    });
  }, [campaign, reset]);

  // load dropdown data
  useEffect(() => {
    (async () => {
      try {
        const [usersRes, locationsRes, creativesRes] = await Promise.all([
          UserAPI.list({ page: 0, limit: 100, filter: { role: "USER" } }),
          LocationAPI.list({ page: 0, limit: 100, filter: {} as any }),
          CreativeAPI.list({ page: 0, size: 100, filter: {} as any }),
        ]);

        if (usersRes?.success) {
          const opts = (usersRes.payload as any)?.page?.map((u: any) => ({ value: u.id, label: `${u.name || u.emailAddress || "User"} (#${u.id})` })) ?? [];
          setAdvertiserOptions(opts);
        }

        if (locationsRes?.success) {
          const opts = (locationsRes.payload as any)?.page?.map((l: any) => ({ value: l.id, label: `${l.name || l.title || "Location"} (#${l.id})` })) ?? [];
          setScreenOptions(opts);
        }

        if (creativesRes?.success) {
          const opts = (creativesRes.payload as any)?.page?.map((c: any) => ({ value: c.id, label: `${c.title || "Creative"} (#${c.id})` })) ?? [];
          setCreativeOptions(opts);
        }
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  return (
    <form onSubmit={id ? updateCampaign : addCampaign}>
      <AlertModal
        show={success}
        onClose={() => setSuccess(false)}
        title={id ? "Campaign Updated!" : "Campaign Created!"}
        message={id ? "Your campaign has been successfully updated." : "Your campaign has been successfully created."}
        type="success"
      />

      <Row>
        {/* LEFT SECTION */}
        <Col xl={7} lg={8}>
          <Card>
            <CardHeader>
              <CardTitle as="h4">{id ? "Update Campaign" : "Campaign Information"}</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                <Col lg={6}>
                  <TextFormInput name="title" label="Title" placeholder="Brand Awareness Campaign" control={control} />
                </Col>
                <Col lg={6}>
                  <SelectFormInput
                    name="type"
                    label="Type"
                    control={control}
                    options={[
                      { value: "STANDARD", label: "Standard" },
                      { value: "PREMIUM", label: "Premium" },
                    ]}
                    required={false}
                  />
                </Col>

                <Col lg={12}>
                  <TextFormInput name="objective" label="Objective" placeholder="Increase brand visibility" control={control} />
                </Col>

                <Col lg={6}>
                  <SelectFormInput
                    name="rateUnit"
                    label="Rate Unit"
                    control={control}
                    options={[
                      { value: "DAILY", label: "Daily" },
                      { value: "WEEKLY", label: "Weekly" },
                      { value: "MONTHLY", label: "Monthly" },
                    ]}
                  />
                </Col>
                <Col lg={6}>
                  <TextFormInput name="rateAmount" type="number" label="Rate Amount" placeholder="5000" control={control} />
                </Col>

                <Col lg={6}>
                  <TextFormInput name="startDate" type="date" label="Start Date" control={control} />
                </Col>
                <Col lg={6}>
                  <TextFormInput name="endDate" type="date" label="End Date" control={control} />
                </Col>

                <Col lg={6}>
                  <TextFormInput name="totalBudget" type="number" label="Total Budget (optional)" placeholder="100000" control={control} required={false} />
                </Col>
                <Col lg={6}>
                  <SelectFormInput
                    name="advertiserId"
                    label="Advertiser"
                    control={control}
                    options={advertiserOptions as any}
                    required={true}
                  />
                </Col>

                <Col lg={12}>
                  <RichTextFormInput
                    name="description"
                    label="Description (optional)"
                    placeholder="Describe your campaign..."
                    control={control}
                    minHeight={200}
                    height={220}
                  />
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>

        {/* RIGHT SECTION */}
        <Col xl={5} lg={6}>
          <Card>
            <CardHeader>
              <CardTitle as="h5" className="mb-0">Targets</CardTitle>
            </CardHeader>
            <CardBody>
              <MultiSelectFormInput
                name="screenIds"
                label="Screens (Locations)"
                control={control}
                options={screenOptions as any}
                required={false}
              />
              <div className="mt-3" />
              <MultiSelectFormInput
                name="creativeIds"
                label="Creatives"
                control={control}
                options={creativeOptions as any}
                required={false}
              />
            </CardBody>
            <CardFooter className="bg-light-subtle d-flex justify-content-end gap-2">
              <Button variant="outline-secondary" disabled={loading} onClick={() => reset()}>
                Reset
              </Button>
              <Button 
                disabled={loading} 
                type="submit"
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
                {loading ? "Please wait..." : id ? "Update Campaign" : "Create Campaign"}
              </Button>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default CampaignAddUpdate;
