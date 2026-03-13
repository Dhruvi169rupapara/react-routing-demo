import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("user");

  const handleLogin = () => {
    // In real app: call your API, get back a JWT
    const fakeToken = "eyJhbGciOiJIUzI1NiJ9.fake";
    login(fakeToken, role);       // store token + role
    navigate("/dashboard");
  };

  return (
    <div>
      <h2>Login</h2>
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
