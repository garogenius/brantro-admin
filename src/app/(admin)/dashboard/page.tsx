import { Metadata } from "next";
import Dashboard from "./components/dashboard";

import PageTItle from "@/components/PageTItle";

export const metadata: Metadata = { title: "Dashboard" };

async function DashboardPage() {
  return (
    <>
     <PageTItle title="Dashboard" />
     <Dashboard/>
    </>
  );
}

export default DashboardPage;
