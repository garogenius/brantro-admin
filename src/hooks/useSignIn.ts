"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginSchemaType } from "@/lib/validators/auth.schema";
import { AuthAPI } from "@/lib/api/auth.api";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { logoutUser } from "@/utils/logout";

export default function useSignIn() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      authProvider: "INTERNAL",
    },
  });

  const login = handleSubmit(async (values) => {
    try {
      logoutUser();
      setLoading(true);

      const res = await AuthAPI.login(values);
      toast.success("Login successful!");

      // Store in Zustand
      setSession(res.payload.user, res.payload.accessToken);

      // Store in COOKIE (required for middleware)
      await fetch("/api/auth/cookie", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: res.payload.accessToken,
        }),
      });

      router.push("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  });

  return { control, loading, login };
}
