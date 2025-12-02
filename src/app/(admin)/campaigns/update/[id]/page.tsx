import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import CampaignAddUpdate from "../../content/CampaignAddUpdate";

export const metadata: Metadata = { title: "Update Campaign" };

interface Props {
  params: { id: string };
}

const CampaignUpdatePage = async ({ params }: Props) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title="UPDATE CAMPAIGN" />
      <CampaignAddUpdate id={id} />
    </>
  );
};

export default CampaignUpdatePage;
