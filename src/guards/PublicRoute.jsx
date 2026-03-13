import { useAuth } from "../Context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

export default function PublicRoute() {
  const { auth } = useAuth();
  return auth ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
