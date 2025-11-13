"use client";

import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.accessToken);
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push("/auth/sign-in");
    }
  }, [token]);

  if (!token) return null; // or loading UI
  return <>{children}</>;
}
