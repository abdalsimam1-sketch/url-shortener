import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../auth.service";
import toast from "react-hot-toast";
import type { ApiResponseType } from "../../../types/ApiResponse";
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";

export const useLogout = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const logoutMutation = useMutation<
    ApiResponseType,
    AxiosError<ApiResponseType>
  >({
    mutationFn: logout,
    onSuccess: () => {
      toast.success("Logout successful");
      navigate("/");
      queryClient.setQueryData(["me"], null);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
    },
  });
  return { logoutMutation };
};
