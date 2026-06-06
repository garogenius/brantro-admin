"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button, Card, CardBody, CardFooter, CardHeader, CardTitle, Col, Row, Spinner } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import SelectFormInput from "@/components/form/SelectFormInput";
import AlertModal from "@/components/AlertModal";
import { toast } from "react-toastify";
import { UserAPI } from "@/lib/api/user.api";
import ThumbnailUpload from "@/components/ThumbnailUpload";
import { FileAPI } from "@/lib/api/file.api";
import { useAuthStore } from "@/store/auth.store";

const schema = z.object({
  avatarFile: z.any().optional(),
  name: z.string().min(1, "Name is required"),
  emailAddress: z.string().min(1, "Email is required").email("Enter a valid email"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  city: z.string().min(1, "City is required"),
  address: z.string().min(1, "Address is required"),
  rate: z.string().optional().refine((val) => !val || !isNaN(Number(val)), {
    message: "Rate must be a valid number",
  }),
  influencerInfo: z.object({
    displayName: z.string().min(1, "Display name is required"),
    primaryPlatform: z.string().min(1, "Primary platform is required"),
    contentCategory: z.array(z.string()).min(1, "Select at least one content category"),
    niche: z.string().min(1, "Niche is required"),
    audienceSizeRange: z.string().min(1, "Audience size range is required"),
    averageEngagementRate: z.coerce.number().min(0, "Engagement rate must be 0 or more"),
    contentFormats: z.array(z.string()).min(1, "Select at least one content format"),
    portfolioLink: z.string().min(1, "Portfolio link is required"),
    availabilityType: z.string().min(1, "Availability type is required"),
  }),
});

type AddInfluencerValues = z.infer<typeof schema>;

const InfluencerAdd = () => {
  const router = useRouter();
  const { user: currentUser, accessToken } = useAuthStore();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { control, handleSubmit } = useForm<AddInfluencerValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      avatarFile: undefined,
      name: "",
      emailAddress: "",
      phoneNumber: "",
      password: "",
      country: "Nigeria",
      state: "",
      city: "",
      address: "",
      influencerInfo: {
        displayName: "",
        primaryPlatform: "",
        contentCategory: [],
        niche: "",
        audienceSizeRange: "",
        averageEngagementRate: 0,
        contentFormats: [],
        portfolioLink: "",
        availabilityType: "",
      },
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      setSubmitting(true);

      let avatarUrl: string | undefined = undefined;
      if (values.avatarFile) {
        const uploadRes = await FileAPI.uploadSingle(values.avatarFile as any, {
          prefix: "user-avatar",
        });
        avatarUrl = uploadRes.s3Key;
      }

      const payload = {
        role: "INFLUENCER",
        authProvider: "INTERNAL",
        avatarUrl,
        influencerInfo: {
          ...values.influencerInfo,
          contentCategory: (values.influencerInfo.contentCategory || []).join(", "),
        },
        name: values.name,
        emailAddress: values.emailAddress,
        phoneNumber: values.phoneNumber,
        password: values.password,
        country: values.country,
        state: values.state,
        city: values.city,
        address: values.address,
        rate: values.rate ? Number(values.rate) : undefined,
        referredById: currentUser?.id,
        createdById: currentUser?.id,
        managerId: currentUser?.role === 'TALENT_MANAGER' ? currentUser?.id : undefined,
      };

      const res = await UserAPI.signup(payload, accessToken || undefined);
      if (res?.success) {
        setSuccess(true);
      } else {
        toast.error(res?.message || "Unable to create influencer");
      }
    } catch (err: any) {
      toast.error(err?.message || "Unable to create influencer");
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <form onSubmit={onSubmit}>
      <AlertModal
        show={success}
        onClose={() => {
          setSuccess(false);
          router.push("/users/influencer");
        }}
        title={"Influencer Created!"}
        message={"Influencer has been successfully added."}
        type="success"
      />

      <Row>
        <Col xl={7} lg={8}>
          <Card>
            <CardHeader>
              <CardTitle as="h4">Basic Information</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                <Col md={6}>
                  <TextFormInput control={control} name="name" label="Full Name" placeholder="e.g. suleiman garo" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="emailAddress" label="Email" placeholder="e.g. user@email.com" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="phoneNumber" label="Phone Number" placeholder="e.g. 080..." />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="password" label="Password" type="password" placeholder="******" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="country" label="Country" placeholder="e.g. Nigeria" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="state" label="State" placeholder="e.g. Akwa Ibom" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="city" label="City" placeholder="e.g. Abuja" />
                </Col>
                <Col md={12}>
                  <TextFormInput control={control} name="rate" label="Rate" placeholder="e.g. 50000" />
                </Col>
                <Col md={12}>
                  <TextAreaFormInput control={control} name="address" label="Address" rows={2} />
                </Col>
              </Row>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle as="h4">Influencer Info</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                <Col md={6}>
                  <TextFormInput control={control} name="influencerInfo.displayName" label="Display Name" placeholder="e.g. Cathleen Allen" />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"influencerInfo.primaryPlatform" as any}
                    label="Primary Platform"
                    options={[
                      { value: "Instagram", label: "Instagram" },
                      { value: "TikTok", label: "TikTok" },
                      { value: "YouTube", label: "YouTube" },
                      { value: "X (Twitter)", label: "X (Twitter)" },
                      { value: "Facebook", label: "Facebook" },
                    ]}
                    placeholder="Select platform"
                  />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"influencerInfo.contentCategory" as any}
                    label="Content Category"
                    isMulti={true}
                    options={[
                      { value: "Technology", label: "Technology" },
                      { value: "Finance", label: "Finance" },
                      { value: "Business", label: "Business" },
                      { value: "Education", label: "Education" },
                      { value: "Comedy", label: "Comedy" },
                      { value: "Lifestyle", label: "Lifestyle" },
                      { value: "Beauty", label: "Beauty" },
                      { value: "Fashion", label: "Fashion" },
                      { value: "Food", label: "Food" },
                      { value: "Travel", label: "Travel" },
                      { value: "Sports", label: "Sports" },
                      { value: "Music", label: "Music" },
                      { value: "Gaming", label: "Gaming" },
                      { value: "News", label: "News" },
                    ]}
                    placeholder="Select categories"
                  />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="influencerInfo.niche" label="Niche" placeholder="e.g. Financial Tips" />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"influencerInfo.audienceSizeRange" as any}
                    label="Audience Size Range"
                    options={[
                      { value: "Below 10k", label: "Below 10k" },
                      { value: "10k – 50k", label: "10k – 50k" },
                      { value: "50k – 100k", label: "50k – 100k" },
                      { value: "100k – 500k", label: "100k – 500k" },
                      { value: "500k – 1M", label: "500k – 1M" },
                      { value: "Above 1M", label: "Above 1M" },
                    ]}
                    placeholder="Select range"
                  />
                </Col>
                <Col md={6}>
                  <TextFormInput
                    control={control}
                    name="influencerInfo.averageEngagementRate"
                    label="Average Engagement Rate"
                    type="number"
                    placeholder="e.g. 5787878"
                  />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"influencerInfo.contentFormats" as any}
                    label="Content Formats"
                    isMulti={true}
                    options={[
                      { value: "Posts", label: "Posts" },
                      { value: "Stories", label: "Stories" },
                      { value: "Live Streams", label: "Live Streams" },
                      { value: "Reels", label: "Reels" },
                      { value: "Short Videos", label: "Short Videos" },
                    ]}
                    placeholder="Select formats"
                  />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="influencerInfo.portfolioLink" label="Portfolio Link" placeholder="https://..." />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="influencerInfo.availabilityType" label="Availability Type" placeholder="e.g. Campaign Based" />
                </Col>
              </Row>
            </CardBody>
            <CardFooter className="border-top d-flex justify-content-end gap-2">
              <Button variant="light" type="button" disabled={submitting} onClick={() => router.back()}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                style={{ backgroundColor: "#003380", borderColor: "#003380", color: "#fff" }}
                onMouseEnter={(e) => {
                  if (!submitting) {
                    e.currentTarget.style.backgroundColor = "#002966";
                    e.currentTarget.style.borderColor = "#002966";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!submitting) {
                    e.currentTarget.style.backgroundColor = "#003380";
                    e.currentTarget.style.borderColor = "#003380";
                  }
                }}
              >
                {submitting ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Creating...
                  </>
                ) : (
                  <>
                    <IconifyIcon icon="bx:plus" className="me-1" />
                    Add Influencer
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </Col>

        <Col xl={5} lg={4}>
          <Controller
            name={"avatarFile" as any}
            control={control as any}
            render={({ field, fieldState }) => (
              <ThumbnailUpload
                title="Upload Avatar"
                required={false}
                value={field.value as any}
                error={fieldState.error?.message}
                onChange={(f) => field.onChange(f)}
              />
            )}
          />

          <Card className="mt-3">
            <CardHeader>
              <CardTitle as="h4">Notes</CardTitle>
            </CardHeader>
            <CardBody className="text-muted">
              Provide accurate influencer details. This action will create a new influencer account and credentials for login.
            </CardBody>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default InfluencerAdd;


