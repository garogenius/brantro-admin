import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  user: any | null;
  accessToken: string | null;
  setSession: (user: any, token: string) => void;
  setUser: (user: any) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,

      setSession: (user, token) => set(() => ({ user, accessToken: token })),

      setUser: (user) => set(() => ({ user })),

      clearSession: () => set(() => ({ user: null, accessToken: null })),
    }),
    { name: "brantro-token" }
  )
);
