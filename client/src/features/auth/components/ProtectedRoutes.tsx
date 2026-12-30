import { useGetMe } from "../hooks/useGetMe";
import { Navigate } from "react-router-dom";

export const ProtectedRoutes = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { meQuery } = useGetMe();
  const user = meQuery.data?.data.user;
  if (meQuery.isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-purple-900 border-t-transparent"></div>
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};
