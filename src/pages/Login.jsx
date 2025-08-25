import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthApi } from "../services/ApiService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await AuthApi.login(email, password);

      if (!user) {
        setError("Invalid login details");
        return;
      }

      // Navigate based on role
      if (user.role === "admin") {
        nav("/admin", { replace: true });
      } else {
        nav("/user", { replace: true });
      }
    } catch (err) {
      console.error("Login error:", err); // 👈 log the error instead of crashing
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3">Login</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
}
