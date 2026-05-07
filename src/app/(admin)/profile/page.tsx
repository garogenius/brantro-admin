"use client";

import React, { useEffect } from "react";
import ProfileMain from "./components/ProfileMain";
import ProfileAbout from "./components/ProfileAbout";
import UserSocialAccounts from "@/app/(admin)/users/content/components/UserSocialAccounts";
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
      <ProfileMain user={user!} analytics={analytics} isMine />

      <ProfileAbout user={user!} analytics={analytics} isMine />
    </>
  );
};

export default ProfilePage;
function getProfile() {
  throw new Error("Function not implemented.");
}

