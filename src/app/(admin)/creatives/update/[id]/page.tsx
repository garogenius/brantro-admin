import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import CreativeAddUpdate from "../../content/CreativeAddUpdate";

export const metadata: Metadata = { title: "Update Creative" };

interface Props {
  params: { id: string };
}

const CreativeUpdatePage = async ({ params }: Props) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title="UPDATE CREATIVE" />
      <CreativeAddUpdate id={id} />
    </>
  );
};

export default CreativeUpdatePage;
