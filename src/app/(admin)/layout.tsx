import AuthGuard from "@/components/AuthGuard";
import FallbackLoading from "@/components/FallbackLoading";
import Footer from "@/components/layout/Footer";
import { ChildrenType } from "@/types/component-props";
import dynamic from "next/dynamic";
import React, { Suspense } from "react";
import TopNavigationBar from "@/components/layout/TopNavigationBar/page";

const VerticalNavigationBar = dynamic(
  () => import("@/components/layout/VerticalNavigationBar/page")
);

const AdminLayout = async ({ children }: ChildrenType) => {
  return (
    <AuthGuard>
      <div className="wrapper">
        <Suspense>
         
          {/* @ts-expect-error Async Server Component */}
          <TopNavigationBar />
        </Suspense>

        <Suspense fallback={<FallbackLoading />}>
          <VerticalNavigationBar />
        </Suspense>

        <div className="page-content">
          <div className="container-fluid">{children}</div>
          <Footer />
        </div>
      </div>
    </AuthGuard>
  );
};

export default AdminLayout;
