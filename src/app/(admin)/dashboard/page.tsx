import { Metadata } from "next";
import Dashboard from "./components/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

async function DashboardPage() {
  return (
    <>
     <Dashboard/>
    </>
  );
}

export default DashboardPage;
