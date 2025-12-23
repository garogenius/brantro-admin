import { useAuthStore } from "@/store/auth.store";
import { NextResponse } from "next/server";

export const logoutUser = async () => {
  const clearSession = useAuthStore.getState().clearSession;

  // remove zustand state
  clearSession();
  const res = NextResponse.json({ success: true });
  // remove token cookie
  res.cookies.set("brantro-token", "", {
    httpOnly: false,
    secure: true,
    path: "/",
    expires: new Date(0),
  });

  // optional: remove localStorage key entirely
  localStorage.removeItem("brantro-token");
};
