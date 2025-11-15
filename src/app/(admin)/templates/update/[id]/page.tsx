import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import UploadTemplate from "../../content/TemplateAddUpdate";
export const metadata: Metadata = { title: "Upload Template" };

const TemplateUploadPage = ({ params }: { params: { id: number } }) => {
  return (
    <>
      <PageTItle title="UPLOAD TEMPLATE" />
      <UploadTemplate id={params.id} />
    </>
  );
};

export default TemplateUploadPage;
