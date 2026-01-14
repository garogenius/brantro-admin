import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import InfluencerAdd from "../content/InfluencerAdd";

export const metadata: Metadata = { title: "Add Influencer" };

const InfluencerUploadPage = async () => {
  return (
    <>
      <PageTItle title="ADD INFLUENCER" />
      <InfluencerAdd />
    </>
  );
};

export default InfluencerUploadPage;



