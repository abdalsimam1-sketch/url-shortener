import { useGetMe } from "../features/auth/hooks/useGetMe";

export const Home = () => {
  const { meQuery } = useGetMe();
  const user = meQuery.data?.data.user;

  return <div>Home</div>;
};
