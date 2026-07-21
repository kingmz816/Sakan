import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Enter your name and phone number.");
      return;
    }
    setError("");
    setLoading(true);
    await login({ name, phone });
    setLoading(false);
    navigate(location.state?.from || "/profile", { replace: true });
  };

  return (
    <div className="app-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Log in</h1>
        <p className="auth-note">
          Use the same name and phone number you contact owners with — reviews are tied to your phone number.
        </p>
        <div className="field">
          <label htmlFor="login-name">Name</label>
          <input
            id="login-name" className="btn-outline"
            value={name} onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="login-phone">Phone</label>
          <input
            id="login-phone" className="btn-outline" placeholder="+973…"
            value={phone} onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        {error && <p className="auth-error">{error}</p>}
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? "Logging in…" : "Log in"}
        </button>
        <p className="auth-note">
          New here? <Link to="/signup" state={location.state}>Create an account</Link>
        </p>
      </form>
    </div>
  );
}
