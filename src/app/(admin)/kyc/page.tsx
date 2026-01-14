import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import KycFlow from "./content/KycFlow";

export const metadata: Metadata = { title: "KYC" };

const KycPage = () => {
  return (
    <>
      <PageTItle title="KYC" />
      <KycFlow />
    </>
  );
};

export default KycPage;





