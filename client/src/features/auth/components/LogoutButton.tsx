import { useLogout } from "../hooks/useLogout";

export const LogoutButton = () => {
  const { logoutMutation } = useLogout();
  return (
    <button
      className="bg-red-600 text-white px-3 py-1 rounded"
      onClick={() => {
        logoutMutation.mutate();
      }}
    >
      Logout
    </button>
  );
};
