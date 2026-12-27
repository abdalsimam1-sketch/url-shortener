import { useQuery } from "@tanstack/react-query";
import { getMe } from "../auth.service";

export const useGetMe = () => {
  const meQuery = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    retry: false,
  });
  return { meQuery };
};
