import PageTItle from "@/components/PageTItle";
import CreativeDetails from "../content/CreativeDetails";

const CreativeDetailsPage = async ({ params }: { params: { id: string } }) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title={"Creative Details"} />
      <CreativeDetails id={id} />
    </>
  );
};

export default CreativeDetailsPage;
