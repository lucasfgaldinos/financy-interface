import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export const PrivateRoutes = () => {
  const {
    authState: { user },
  } = useAuth();

  if (!user) {
    return <Navigate to={"/login"} />;
  }

  return <Outlet />;
};
