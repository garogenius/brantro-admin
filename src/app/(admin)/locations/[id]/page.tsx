import PageTItle from "@/components/PageTItle";
import LocationDetails from "../content/LocationDetails";

type Params = {
  params: {
    id: string;
  };
};

const LocationDetailsPage = ({ params }: Params) => {
  const id = Number(params.id);
  return (
    <>
      <PageTItle title="LOCATION DETAILS" />
      <LocationDetails id={id} />
    </>
  );
};

export default LocationDetailsPage;
