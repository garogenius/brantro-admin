import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import CampaignAddUpdate from "../content/CampaignAddUpdate";

export const metadata: Metadata = { title: "Create Campaign" };

const CampaignUploadPage = async () => {
  return (
    <>
      <PageTItle title="CREATE CAMPAIGN" />
      <CampaignAddUpdate />
    </>
  );
};

export default CampaignUploadPage;
