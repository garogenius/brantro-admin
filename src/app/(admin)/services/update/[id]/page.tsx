import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import ServiceAddUpdate from "../../content/ServiceAddUpdate";

export const metadata: Metadata = { title: "Update Service" };

interface Props {
  params: { id: string };
}

const ServiceUpdatePage = async ({ params }: Props) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title="UPDATE SERVICE" />
      <ServiceAddUpdate id={id} />
    </>
  );
};

export default ServiceUpdatePage;
