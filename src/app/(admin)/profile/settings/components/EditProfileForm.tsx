"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardBody, CardHeader, CardTitle, Col, Row, Button, Spinner } from "react-bootstrap";
import useProfile from "@/hooks/useProfile";
import TextFormInput from "@/components/form/TextFormInput";
import TextAreaFormInput from "@/components/form/TextAreaFormInput";
import ThumbnailUpload from "@/components/ThumbnailUpload";
import { formatUrl } from "@/types/utils";
import { UserModel } from "@/types/user.model";

const schema = z.object({
    name: z.string().min(1, "Name is required"),
    phoneNumber: z.string().optional(),
    bio: z.string().optional(),
    country: z.string().optional(),
    state: z.string().optional(),
    city: z.string().optional(),
    address: z.string().optional(),
    rate: z.string().optional(),
    avatarFile: z.any().optional(),
    coverFile: z.any().optional(),
});

type EditProfileValues = z.infer<typeof schema>;

interface EditProfileFormProps {
    user: UserModel;
}

const EditProfileForm = ({ user }: EditProfileFormProps) => {
    const { loading, updateProfile } = useProfile();

    const { control, handleSubmit, reset } = useForm<EditProfileValues>({
        resolver: zodResolver(schema) as any,
        defaultValues: {
            name: user.name || "",
            phoneNumber: user.phoneNumber || "",
            bio: user.bio || "",
            country: user.country || "",
            state: user.state || "",
            city: user.city || "",
            address: user.address || "",
            rate: user.rate ? user.rate.toString() : "",
        },
    });

    const onSubmit = handleSubmit(async (values) => {
        const payload: any = { ...values };
        if (payload.rate !== undefined && payload.rate !== "") {
            const parsedRate = Number(payload.rate);
            if (isNaN(parsedRate)) {
                alert("Rate must be a valid numeric value.");
                return;
            }
            payload.rate = parsedRate;
        } else {
            delete payload.rate;
        }
        await updateProfile(user.id, payload);
    });

    return (
        <form onSubmit={onSubmit}>
            <Row>
                <Col xl={9}>
                    <Card>
                        <CardHeader>
                            <CardTitle as="h4">Edit Profile Information</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <Row>
                                <Col md={6}>
                                    <TextFormInput
                                        control={control}
                                        name="name"
                                        label="Full Name"
                                        placeholder="Enter your full name"
                                    />
                                </Col>
                                <Col md={6}>
                                    <TextFormInput
                                        control={control}
                                        name="phoneNumber"
                                        label="Phone Number"
                                        placeholder="Enter your phone number"
                                    />
                                </Col>
                                <Col md={12}>
                                    <TextAreaFormInput
                                        control={control}
                                        name="bio"
                                        label="Bio"
                                        placeholder="Tell us about yourself"
                                        rows={4}
                                    />
                                </Col>
                            </Row>

                            <h5 className="mt-4 mb-3 fw-semibold">Address Details</h5>
                            <Row>
                                <Col md={6}>
                                    <TextFormInput
                                        control={control}
                                        name="country"
                                        label="Country"
                                        placeholder="Enter country"
                                    />
                                </Col>
                                <Col md={6}>
                                    <TextFormInput
                                        control={control}
                                        name="state"
                                        label="State"
                                        placeholder="Enter state"
                                    />
                                </Col>
                                <Col md={6}>
                                    <TextFormInput
                                        control={control}
                                        name="city"
                                        label="City"
                                        placeholder="Enter city"
                                    />
                                </Col>
                                <Col md={6}>
                                    <TextFormInput
                                        control={control}
                                        name="address"
                                        label="Address"
                                        placeholder="Enter address"
                                    />
                                </Col>
                                <Col md={12}>
                                    <TextFormInput
                                        control={control}
                                        name="rate"
                                        label="Rate"
                                        placeholder="Enter your rate"
                                    />
                                </Col>
                            </Row>

                            <div className="mt-4 text-end">
                                <Button type="submit" variant="primary" disabled={loading}>
                                    {loading ? <Spinner size="sm" className="me-1" /> : null}
                                    Save Changes
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                </Col>

                <Col xl={3}>
                    <Card>
                        <CardHeader>
                            <CardTitle as="h4">Profile Media</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <Controller
                                control={control}
                                name="avatarFile"
                                render={({ field, fieldState }) => (
                                    <ThumbnailUpload
                                        title="Profile Image"
                                        required={false}
                                        value={field.value}
                                        defaultUrl={user.avatarUrl ? formatUrl(user.avatarUrl) : undefined}
                                        error={fieldState.error?.message}
                                        onChange={(file) => field.onChange(file)}
                                    />
                                )}
                            />

                            <Controller
                                control={control}
                                name="coverFile"
                                render={({ field, fieldState }) => (
                                    <ThumbnailUpload
                                        title="Cover Thumbnail"
                                        required={false}
                                        value={field.value}
                                        defaultUrl={user.coverUrl ? formatUrl(user.coverUrl) : undefined}
                                        error={fieldState.error?.message}
                                        onChange={(file) => field.onChange(file)}
                                    />
                                )}
                            />
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </form>
    );
};

export default EditProfileForm;
