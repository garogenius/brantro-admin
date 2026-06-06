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
import PasswordFormInput from "@/components/form/PasswordFormInput";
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
  artistInfo: z.object({
    stageName: z.string().min(1, "Stage name is required"),
    primaryProfession: z.string().min(1, "Primary profession is required"),
    specialization: z.array(z.string()).optional(),
    genres: z.array(z.string()).min(1, "Select at least one genre"),
    yearsOfExperience: z.coerce.number().min(0, "Years of experience must be 0 or more"),
    numberOfProductions: z.coerce.number().min(0, "Number of productions must be 0 or more"),
    portfolioLink: z.string().min(1, "Portfolio link is required"),
    availabilityType: z.array(z.string()).min(1, "Select at least one availability type"),
    managementType: z.string().default("TALENT_MANAGER"),
  }),
});

type AddArtistValues = z.infer<typeof schema>;

const ArtistAdd = () => {
  const router = useRouter();
  const { user: currentUser, accessToken } = useAuthStore();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { control, handleSubmit } = useForm<AddArtistValues>({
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
      artistInfo: {
        stageName: "",
        primaryProfession: "",
        specialization: [],
        genres: [],
        yearsOfExperience: 0,
        numberOfProductions: 0,
        portfolioLink: "",
        availabilityType: [],
        managementType: "TALENT_MANAGER",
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
        role: "ARTIST",
        authProvider: "INTERNAL",
        avatarUrl,
        artistInfo: {
          ...values.artistInfo,
          genres: values.artistInfo.genres,
          specialization: values.artistInfo.specialization ? values.artistInfo.specialization.join(", ") : undefined,
          availabilityType: values.artistInfo.availabilityType ? values.artistInfo.availabilityType.join(", ") : undefined,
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
        toast.error(res?.message || "Unable to create artist");
      }
    } catch (err: any) {
      toast.error(err?.message || "Unable to create artist");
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
          router.push("/users/artist");
        }}
        title={"Artist Created!"}
        message={"Artist has been successfully added."}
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
                  <PasswordFormInput control={control} name="password" label="Password" placeholder="******" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="country" label="Country" placeholder="e.g. Nigeria" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="state" label="State" placeholder="e.g. Lagos" />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="city" label="City" placeholder="e.g. Ikeja" />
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
              <CardTitle as="h4">Artist Info</CardTitle>
            </CardHeader>
            <CardBody>
              <Row className="g-2">
                <Col md={6}>
                  <TextFormInput control={control} name="artistInfo.stageName" label="Stage Name" placeholder="e.g. Wizzy" />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"artistInfo.primaryProfession" as any}
                    label="Primary Profession"
                    options={[
                      { value: "Singer", label: "Singer" },
                      { value: "Rapper", label: "Rapper" },
                      { value: "Producer", label: "Producer" },
                      { value: "Dancer", label: "Dancer" },
                      { value: "Actor", label: "Actor" },
                      { value: "Instrumentalist", label: "Instrumentalist" },
                    ]}
                    placeholder="Select profession"
                  />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"artistInfo.genres" as any}
                    label="Genres"
                    isMulti={true}
                    options={[
                      { value: "Afrobeats", label: "Afrobeats" },
                      { value: "Hip Hop", label: "Hip Hop" },
                      { value: "Reggae", label: "Reggae" },
                      { value: "R&B", label: "R&B" },
                      { value: "Gospel", label: "Gospel" },
                      { value: "Jazz", label: "Jazz" },
                      { value: "Rock", label: "Rock" },
                      { value: "Highlife", label: "Highlife" },
                    ]}
                    placeholder="Select genres"
                  />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"artistInfo.specialization" as any}
                    label="Specialization"
                    isMulti={true}
                    options={[
                      { value: "Vocalist", label: "Vocalist" },
                      { value: "Lyricist", label: "Lyricist" },
                      { value: "Composer", label: "Composer" },
                      { value: "Choreographer", label: "Choreographer" },
                      { value: "Beatmaker", label: "Beatmaker" },
                      { value: "Voice Actor", label: "Voice Actor" },
                      { value: "Session Musician", label: "Session Musician" },
                    ]}
                    placeholder="Select specializations"
                  />
                </Col>
                <Col md={6}>
                  <TextFormInput
                    control={control}
                    name="artistInfo.yearsOfExperience"
                    label="Years Of Experience"
                    type="number"
                    placeholder="e.g. 5"
                  />
                </Col>
                <Col md={6}>
                  <TextFormInput
                    control={control}
                    name="artistInfo.numberOfProductions"
                    label="Number of Productions"
                    type="number"
                    placeholder="e.g. 10"
                  />
                </Col>
                <Col md={6}>
                  <TextFormInput control={control} name="artistInfo.portfolioLink" label="Portfolio Link" placeholder="https://..." />
                </Col>
                <Col md={6}>
                  <SelectFormInput
                    control={control as any}
                    name={"artistInfo.availabilityType" as any}
                    label="Availability Type"
                    isMulti={true}
                    options={[
                      { value: "Full time", label: "Full time" },
                      { value: "Part time", label: "Part time" },
                      { value: "On demand", label: "On demand" },
                      { value: "Contract", label: "Contract" },
                      { value: "Campaign based", label: "Campaign based" },
                    ]}
                    placeholder="Select availabilities"
                  />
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
                    Add Artist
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
              Provide accurate artist details. This action will create a new artist account and credentials for login.
            </CardBody>
          </Card>
        </Col>
      </Row>
    </form>
  );
};

export default ArtistAdd;
