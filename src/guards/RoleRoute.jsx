import { useAuth } from "../Context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

export default function RoleRoute({ allowedRoles }) {
  const { auth } = useAuth();

  if (!auth) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(auth.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
