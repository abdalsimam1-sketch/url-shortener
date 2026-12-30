import { useMutation } from "@tanstack/react-query";
import type { ApiResponseType } from "../../../types/ApiResponse";
import type { LoginFormType, UserType } from "../auth.types";
import type { AxiosError } from "axios";
import { login } from "../auth.service";
import toast from "react-hot-toast";

export const useLogin = () => {
  const loginMutation = useMutation<
    ApiResponseType<{ user: UserType }>,
    AxiosError<ApiResponseType>,
    LoginFormType
  >({
    mutationFn: (loginForm) => login(loginForm),
    onSuccess: () => {
      toast.success("Login successful");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
    },
  });

  return { loginMutation };
};
