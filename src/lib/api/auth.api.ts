import api from "./axios";
import { LoginSchemaType } from "../validators/auth.schema";

export const AuthAPI = {
  login: async (payload: LoginSchemaType) => {
    const response = await api.post("/auth/login", payload);
    return response.data;
  },

  signup: async (payload: Record<string, any>) => {
    const response = await api.post("/user/signup", payload);
    return response.data;
  },

  verifyAccount: async (payload: { identity: string; otp: string }) => {
    const response = await api.post("/user/verify-account", payload);
    return response.data;
  },
};
