import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import { authApi } from "../../services/api";

const LoginPage = () => {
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

      // Redirect to dashboard after successful login.
      navigate("/dashboard");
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
          <div className="brand-icon">SP</div>
          <div>
            <h1>Student Portal</h1>
            <p>Securely access your courses, schedule, and grades.</p>
          </div>
        </div>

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

      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px;
          background: radial-gradient(circle at top left, rgba(75, 123, 236, 0.2), transparent 25%),
            radial-gradient(circle at bottom right, rgba(88, 214, 141, 0.2), transparent 20%),
            linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #f8fafc;
          font-family: "Inter", "Segoe UI", sans-serif;
        }

        .login-card {
          width: min(520px, 100%);
          background: rgba(15, 23, 42, 0.96);
          border: 1px solid rgba(148, 163, 184, 0.15);
          box-shadow: 0 40px 80px rgba(15, 23, 42, 0.35);
          border-radius: 24px;
          padding: 36px;
          backdrop-filter: blur(16px);
        }

        .brand-section {
          display: flex;
          gap: 16px;
          align-items: center;
          margin-bottom: 32px;
        }

        .brand-icon {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          background: linear-gradient(135deg, #4f46e5, #38bdf8);
          display: grid;
          place-items: center;
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          box-shadow: 0 16px 32px rgba(56, 189, 248, 0.18);
        }

        h1 {
          margin: 0;
          font-size: 1.9rem;
          letter-spacing: -0.03em;
          color: #ffffff;
        }

        .brand-section p {
          margin: 6px 0 0;
          color: #cbd5e1;
          line-height: 1.6;
        }

        .login-form {
          display: grid;
          gap: 18px;
        }

        .form-group {
          display: grid;
          gap: 8px;
        }

        label {
          color: #cbd5e1;
          font-size: 0.95rem;
        }

        input[type="email"],
        input[type="password"] {
          width: 100%;
          padding: 14px 16px;
          border-radius: 14px;
          border: 1px solid rgba(148, 163, 184, 0.18);
          background: rgba(15, 23, 42, 0.85);
          color: #f8fafc;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
          font-size: 1rem;
        }

        input[type="email"]:focus,
        input[type="password"]:focus {
          border-color: rgba(56, 189, 248, 0.9);
          box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.12);
        }

        .row {
          display: flex;
          align-items: center;
        }

        .space-between {
          justify-content: space-between;
        }

        .checkbox-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #94a3b8;
          font-size: 0.95rem;
        }

        .checkbox-label input {
          width: 16px;
          height: 16px;
          accent-color: #38bdf8;
        }

        .secondary-link {
          background: transparent;
          border: none;
          color: #60a5fa;
          font-size: 0.95rem;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
        }

        .secondary-link:hover {
          color: #93c5fd;
        }

        .primary-button {
          width: 100%;
          padding: 14px 0;
          border: none;
          border-radius: 14px;
          font-size: 1rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          box-shadow: 0 14px 30px rgba(56, 189, 248, 0.2);
        }

        .primary-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 35px rgba(56, 189, 248, 0.24);
        }

        .login-footer {
          margin-top: 28px;
          color: #94a3b8;
          font-size: 0.95rem;
          text-align: center;
        }

        @media (max-width: 540px) {
          .login-card {
            padding: 28px 22px;
          }

          .brand-section {
            flex-direction: column;
            align-items: flex-start;
          }

          .row {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
          }

          .space-between {
            justify-content: flex-start;
          }

          .secondary-link {
            text-align: left;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
