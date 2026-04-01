import PageTItle from "@/components/PageTItle";
import LocationAddUpdate from "../content/LocationAddUpdate";
import { Suspense } from "react";
import LocationFormShimmer from "../content/components/LocationFormShimmer";

const UploadLocationPage = () => {
  return (
    <>
      <PageTItle title="Add Location" />
      <Suspense fallback={<LocationFormShimmer />}>
        <LocationAddUpdate />
      </Suspense>
    </>
  );
};

export default UploadLocationPage;
