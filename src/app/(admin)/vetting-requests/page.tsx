import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import VettingRequestList from "./content/VettingRequestList";

export const metadata: Metadata = { title: "Vetting Requests" };

const VettingRequestsPage = () => {
  return (
    <>
      <PageTItle title="VETTING REQUESTS" />
      <VettingRequestList />
    </>
  );
};

export default VettingRequestsPage;




