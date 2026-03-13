import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext";

export default function Navbar() {
    const { auth, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc", marginBottom: "1rem" }}>
            <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
            <Link to="/about" style={{ marginRight: "1rem" }}>About</Link>

            {auth ? (
                <>
                    <Link to="/dashboard" style={{ marginRight: "1rem" }}>Dashboard</Link>
                    <Link to="/profile" style={{ marginRight: "1rem" }}>Profile</Link>
                    {auth.role === "admin" && (
                        <Link to="/admin" style={{ marginRight: "1rem" }}>Admin Panel</Link>
                    )}
                    <button onClick={handleLogout}>Logout ({auth.role})</button>
                </>
            ) : (
                <>
                    <Link to="/login" style={{ marginRight: "1rem" }}>Login</Link>
                    <Link to="/register">Register</Link>
                </>
            )}
        </nav>
    );
}
