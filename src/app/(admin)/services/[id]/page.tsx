import PageTItle from "@/components/PageTItle";
import ServiceDetails from "../content/ServiceDetails";

const ServiceDetailsPage = async ({ params }: { params: { id: string } }) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title={"Service Details"} />
      <ServiceDetails id={id} />
    </>
  );
};

export default ServiceDetailsPage;
