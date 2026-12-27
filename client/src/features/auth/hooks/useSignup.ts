import { useMutation } from "@tanstack/react-query";
import { signup } from "../auth.service";
import type { ApiResponseType } from "../../../types/ApiResponse";
import type { AxiosError } from "axios";
import type { SignupFormType, UserType } from "../auth.types";
import toast from "react-hot-toast";

export const useSignup = () => {
  const signupMutation = useMutation<
    ApiResponseType<{ user: UserType }>,
    AxiosError<ApiResponseType>,
    SignupFormType
  >({
    mutationFn: (signupForm) => signup(signupForm),
    onSuccess: () => {
      toast.success("Signup successful");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });
  return { signupMutation };
};
