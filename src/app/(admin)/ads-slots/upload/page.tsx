import PageTItle from "@/components/PageTItle";
import AdSlotAddUpdate from "../content/AdSlotAddUpdate";
import { Suspense } from "react";
import AdSlotFormShimmer from "../content/components/AdSlotFormShimmer";

const UploadAdSlotPage = () => {
  return (
    <>
      <PageTItle title="Create Ad Slot" />
      <Suspense fallback={<AdSlotFormShimmer />}>
        <AdSlotAddUpdate />
      </Suspense>
    </>
  );
};

export default UploadAdSlotPage;
