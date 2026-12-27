import { api } from "../../lib/api";
import type { ApiResponseType } from "../../types/ApiResponse";
import type { SignupFormType, UserType } from "./auth.types";

export const signup = async (signupForm: SignupFormType) => {
  const response = await api.post<ApiResponseType<{ user: UserType }>>(
    "/auth/signup",
    signupForm,
  );
  return response.data;
};
