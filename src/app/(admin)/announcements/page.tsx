import React from "react";
import { Metadata } from "next";
import PageTItle from "@/components/PageTItle";
import AnnouncementList from "./contents/AnnouncementList";

export const metadata: Metadata = { title: "Announcements" };

const AnnouncementsPage = () => {
  return (
    <>
      <PageTItle title="ANNOUNCEMENTS" />
      <AnnouncementList />
    </>
  );
};

export default AnnouncementsPage;
