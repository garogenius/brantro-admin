import api from "./axios";
import { LoginSchemaType } from "../validators/auth.schema";

export const AuthAPI = {
  login: async (payload: LoginSchemaType) => {
    const response = await api.post("/auth/login", payload);
    return response.data;
  },
};
