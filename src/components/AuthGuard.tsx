"use client";

import { useAuthStore } from "@/store/auth.store";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import FallbackLoading from "./FallbackLoading";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.accessToken);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!token) {
      router.push(`/auth/sign-in?redirectTo=${pathname}`);
    }
  }, [token]);

  if (!token) return <FallbackLoading />;
  return <>{children}</>;
}
