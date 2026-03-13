import { useAuth } from "../Context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRoute() {
    const { auth } = useAuth();
    return auth ? <Outlet /> : <Navigate to="/login" replace />;
}
