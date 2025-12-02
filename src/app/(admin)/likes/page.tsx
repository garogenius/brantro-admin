import React from "react";
import { Metadata } from "next";
import PageTItle from "@/components/PageTItle";
import LikesAnalytics from "./contents/LikesAnalytics";

export const metadata: Metadata = { title: "Likes Analytics" };

const LikesPage = () => {
  return (
    <>
      <PageTItle title="LIKES ANALYTICS" />
      <LikesAnalytics />
    </>
  );
};

export default LikesPage;
