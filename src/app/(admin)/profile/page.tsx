
"use client";

import React, { useEffect } from "react";
import { ProfileMainLeft, ProfileMainRight } from "./components/ProfileMain";
import { ProfileAboutLeft, ProfileAboutRight } from "./components/ProfileAbout";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import useProfile from "@/hooks/useProfile";
import useReviews from "@/hooks/useReviews";
import { Spinner, Row, Col } from "react-bootstrap";
import { useAuthStore } from "@/store/auth.store";

const ProfilePage = () => {
  const { user, fetching, getProfile } = useProfile();
  const { analytics, getAnalytics } = useReviews();
  const authenticatedUser = useAuthStore((state) => state.user);

  useEffect(() => {
    if (authenticatedUser?.id) {
        getProfile(authenticatedUser.id);
    }
  }, [getProfile, authenticatedUser?.id]);

  useEffect(() => {
    if (user?.id) {
      const roleTargetType =
        user.role === "HOST"
          ? "HOST"
          : user.role === "CREATOR" || user.role === "CREATIVE"
            ? "CREATOR"
            : "USER";
      getAnalytics({ targetType: roleTargetType as any, targetId: user.id });
    }
  }, [user?.id, user?.role, getAnalytics]);

  if (fetching && !user) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (!user && !fetching) {
    return (
      <div className="text-center py-5 mt-5">
        <h4>Profile not found</h4>
        <p className="text-muted">Unable to load your profile details.</p>
      </div>
    );
  }

  return (
    <>
      <PageTItle title="PROFILE" />
      <Row>
        <Col xl={8} lg={7}>
          <ProfileMainLeft user={user!} analytics={analytics} isMine />
          <ProfileAboutLeft user={user!} analytics={analytics} isMine />
        </Col>
        <Col xl={4} lg={5}>
          <ProfileMainRight user={user!} analytics={analytics} isMine />
          <ProfileAboutRight user={user!} analytics={analytics} isMine />
        </Col>
      </Row>
    </>
  );
};

export default ProfilePage;
