import React from "react";
import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import ArtistAdd from "../content/ArtistAdd";

export const metadata: Metadata = { title: "Add Artist" };

const ArtistUploadPage = async () => {
  return (
    <>
      <PageTItle title="ADD ARTIST" />
      <ArtistAdd />
    </>
  );
};

export default ArtistUploadPage;
