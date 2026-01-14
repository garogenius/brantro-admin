import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import VettingPlanList from "./content/VettingPlanList";

export const metadata: Metadata = { title: "Vetting Plans" };

const VettingPlansPage = () => {
  return (
    <>
      <PageTItle title="VETTING PLANS" />
      <VettingPlanList />
    </>
  );
};

export default VettingPlansPage;




