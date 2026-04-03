import axios from "axios";
import { useAuthStore } from "@/store/auth.store";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 15000,
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const msg = error?.response?.data?.message || "Network Error";
    return Promise.reject(new Error(msg));
  }
);

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;

  config.headers = config.headers || {};

  // If Authorization is already set (e.g. forced for public endpoints), don't overwrite it
  if (!config.headers.Authorization) {
    config.headers.Authorization = token
      ? `Bearer ${token}`
      : `Bearer ${process.env.NEXT_PUBLIC_API_DEFAULT_TOKEN}`;
  }

  return config;
});

export default api;
