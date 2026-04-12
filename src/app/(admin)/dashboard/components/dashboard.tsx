"use client";

import { useAuthStore } from "@/store/auth.store";
import AdminDashboard from "./admin-dashboard";

const Dashboard = () => {
  const authenticatedUser = useAuthStore.getState().user;

  return (
    //if user show user dashboard
    <AdminDashboard />
  );
};

export default Dashboard;
