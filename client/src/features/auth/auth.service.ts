import { api } from "../../lib/api";
import type { ApiResponseType } from "../../types/ApiResponse";
import type { LoginFormType, SignupFormType, UserType } from "./auth.types";

export const signup = async (signupForm: SignupFormType) => {
  const response = await api.post<ApiResponseType<{ user: UserType }>>(
    "/auth/signup",
    signupForm,
  );
  return response.data;
};

export const login = async (loginForm: LoginFormType) => {
  const response = await api.post<ApiResponseType<{ user: UserType }>>(
    "/auth/login",
    loginForm,
  );
  return response.data;
};

export const getMe = async () => {
  const response =
    await api.get<ApiResponseType<{ user: UserType }>>("/auth/me");
  return response.data;
};

export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};
