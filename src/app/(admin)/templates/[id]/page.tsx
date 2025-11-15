import PageTItle from "@/components/PageTItle";
import TemplateDetails from "../content/TemplateDetails";

const TemplatetDetailsPage = async ({ params }: { params: { id: number } }) => {
  return (
    <>
      <PageTItle title={"Template Details"} />
      <TemplateDetails id={params.id} />
    </>
  );
};

export default TemplatetDetailsPage;
