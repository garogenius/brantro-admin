import PageTItle from "@/components/PageTItle";
import AdSlotAddUpdate from "../../content/AdSlotAddUpdate";

interface Props {
  params: { id: string };
}

const UpdateAdSlotPage = ({ params }: Props) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title={`Update Ad Slot #${params.id}`} />
      <AdSlotAddUpdate id={id} />
    </>
  );
};

export default UpdateAdSlotPage;
