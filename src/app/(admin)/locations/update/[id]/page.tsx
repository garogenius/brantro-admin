import PageTItle from "@/components/PageTItle";
import LocationAddUpdate from "../../content/LocationAddUpdate";

interface Props {
  params: { id: string };
}

const UpdateLocationPage = ({ params }: Props) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title={`Update Location #${params.id}`} />
      <LocationAddUpdate id={id} />
    </>
  );
};

export default UpdateLocationPage;
