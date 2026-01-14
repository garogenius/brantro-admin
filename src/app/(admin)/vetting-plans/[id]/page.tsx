import PageTItle from "@/components/PageTItle";
import { Metadata } from "next";
import VettingPlanDetails from "../content/VettingPlanDetails";

export const metadata: Metadata = { title: "Vetting Plan Details" };

const VettingPlanDetailsPage = () => {
  return (
    <>
      <PageTItle title="VETTING PLAN DETAILS" />
      <VettingPlanDetails />
    </>
  );
};

export default VettingPlanDetailsPage;




