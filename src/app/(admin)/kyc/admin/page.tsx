import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import KycAdminDashboard from "./content/KycAdminDashboard";

export const metadata: Metadata = { title: "KYC Admin" };

const KycAdminPage = () => {
  return (
    <>
      <PageTItle title="KYC ADMIN" />
      <KycAdminDashboard />
    </>
  );
};

export default KycAdminPage;





