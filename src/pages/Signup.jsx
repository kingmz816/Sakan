import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("viewer");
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
    await signup({ name, phone, role });
    setLoading(false);
    navigate(location.state?.from || "/profile", { replace: true });
  };

  return (
    <div className="app-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create your account</h1>

        <div className="field">
          <label>I'm looking to...</label>
          <div className="role-choice">
            <button
              type="button"
              className={`role-option${role === "viewer" ? " active" : ""}`}
              onClick={() => setRole("viewer")}
            >
              Rent a place
            </button>
            <button
              type="button"
              className={`role-option${role === "lister" ? " active" : ""}`}
              onClick={() => setRole("lister")}
            >
              List a place
            </button>
          </div>
        </div>

        <div className="field">
          <label htmlFor="signup-name">Name</label>
          <input
            id="signup-name" className="btn-outline"
            value={name} onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="signup-phone">Phone</label>
          <input
            id="signup-phone" className="btn-outline" placeholder="+973…"
            value={phone} onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        {error && <p className="auth-error">{error}</p>}
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </button>
        <p className="auth-note">
          Already have an account? <Link to="/login" state={location.state}>Log in</Link>
        </p>
      </form>
    </div>
  );
}
