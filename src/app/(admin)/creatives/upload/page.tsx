import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import CreativeAddUpdate from "../content/CreativeAddUpdate";

export const metadata: Metadata = { title: "Upload Creative" };

const CreativeUploadPage = async () => {
  return (
    <>
      <PageTItle title="UPLOAD CREATIVE" />
      <CreativeAddUpdate />
    </>
  );
};

export default CreativeUploadPage;
