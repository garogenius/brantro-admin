import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import ServiceAddUpdate from "../content/ServiceAddUpdate";

export const metadata: Metadata = { title: "Create Service" };

const ServiceUploadPage = async () => {
  return (
    <>
      <PageTItle title="CREATE SERVICE" />
      <ServiceAddUpdate />
    </>
  );
};

export default ServiceUploadPage;
