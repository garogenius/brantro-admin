import PageTItle from "@/components/PageTItle";
import CampaignDetails from "../content/CampaignDetails";

const CampaignDetailsPage = async ({ params }: { params: { id: string } }) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title={"Campaign Details"} />
      <CampaignDetails id={id} />
    </>
  );
};

export default CampaignDetailsPage;
