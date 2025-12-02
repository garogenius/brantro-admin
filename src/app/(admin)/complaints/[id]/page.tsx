import PageTItle from "@/components/PageTItle";
import ComplaintDetails from "../content/ComplaintDetails";

const ComplaintDetailsPage = async ({ params }: { params: { id: string } }) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title={"Complaint Details"} />
      <ComplaintDetails id={id} />
    </>
  );
};

export default ComplaintDetailsPage;
