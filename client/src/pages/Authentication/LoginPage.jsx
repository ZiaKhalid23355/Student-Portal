// import Faculty_Student_Login_Page from "../assets/Faculty_Student_Login_Page.jpg";


import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import { dashboardFor } from "../../services/roles";
import { authApi } from "../../services/api";
import { isDemoMode } from "../../services/demo";
import useDemoLogin from "../../hooks/useDemoLogin";
import "../../styles/all.css";

const LoginPage = () => {
  const demo = useDemoLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }

    if (location.state?.successMessage) {
      setSuccessMessage(location.state.successMessage);
    }
  }, [location.state]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      // Login request starts here.
      const data = await authApi.login({ email, password });

      const { token } = data;

      if (!token) {
        setError("No token received from server");
        return;
      }

      // JWT is stored here.
      // We use localStorage so the token persists across page refreshes
      // and can be sent with subsequent API requests.
      localStorage.setItem("token", token);

      // Also update AuthContext so the app knows the user is authenticated.
      login(token);

      // Show success in console.
      console.log("Login successful");

      // Redirect to the dashboard for the role the SERVER says this user has,
      // not the portal button they clicked, so a student can't open the faculty portal.
      navigate(dashboardFor(data.user?.role));

    } catch (err) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="brand-section">
          {/* <div className="brand-icon"></div> */}
          <div>
            <h1>Login</h1>
            <p>Please enter your credentials to access your account.</p>
          </div>
        </div>

        {isDemoMode && (
          <div className="success-box" role="note" style={{ marginBottom: "16px" }}>
            <strong>Just looking around?</strong> Open a demo account in one click.
            <div className="row" style={{ gap: "12px", marginTop: "8px", flexWrap: "wrap" }}>
              {["faculty", "student"].map((role) => (
                <button
                  key={role}
                  type="button"
                  className="secondary-link"
                  disabled={Boolean(demo.loadingRole)}
                  onClick={() => demo.signInAsDemo(role)}
                >
                  {demo.loadingRole === role
                    ? "Signing in..."
                    : `Enter as ${role === "faculty" ? "Faculty" : "Student"} (demo)`}
                </button>
              ))}
            </div>
            {demo.error && <div className="error-message" role="alert">{demo.error}</div>}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="row space-between">
            <label className="checkbox-label">
              <input type="checkbox" /> Remember me
            </label>
            <button type="button" className="secondary-link">
              Forgot password?
            </button>
          </div>

          {successMessage && (
            <div className="success-box" role="status">
              {successMessage}
            </div>
          )}

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="primary-button" disabled={loading} aria-busy={loading}>
            Sign In
          </button>
        </form>

        <div className="login-footer">
          Not registered? <a href="/register" className="secondary-link">Register here</a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
