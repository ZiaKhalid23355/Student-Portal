import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../services/api";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");


  
  
  const validate = () => {
    const validationErrors = [];

    if (!fullName.trim()) {
      validationErrors.push("Full Name is required.");
    }

    if (!email.trim()) {
      validationErrors.push("Email is required.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      validationErrors.push("Please enter a valid email address.");
    }

    if (!password) {
      validationErrors.push("Password is required.");
    } else if (password.length < 6) {
      validationErrors.push("Password must be at least 6 characters.");
    }

    if (!confirmPassword) {
      validationErrors.push("Confirm Password is required.");
    } else if (password !== confirmPassword) {
      validationErrors.push("Passwords do not match.");
    }

    setErrors(validationErrors);
    return validationErrors.length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccess("");
    setErrors([]);

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      await authApi.register({
        name: fullName,
        email,
        password,
      });

      setSuccess("Registration successful. Please sign in.");
      navigate("/login", {
        state: {
          email,
          successMessage: "Registration successful. Please sign in.",
        },
      });
    } catch (error) {
      setErrors([error.message]);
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
            <h1>Create your account</h1>
            <p>Join the Student Portal to manage students, attendance, and reporting.</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Jane Doe"
              required
            />
          </div>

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
              placeholder="Create a password"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
              required
            />
          </div>

          {errors.length > 0 && (
            <div className="error-box" role="alert">
              <strong>Check the form and try again.</strong>
              <ul>
                {errors.map((errorItem) => (
                  <li key={errorItem}>{errorItem}</li>
                ))}
              </ul>
            </div>
          )}

          {success && <div className="success-box">{success}</div>}

          <button type="submit" className="primary-button" disabled={loading} aria-busy={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="login-footer">
          Already have an account? <Link to="/login" className="secondary-link">Sign in</Link>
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

        input[type="text"],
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

        input:focus {
          border-color: rgba(56, 189, 248, 0.9);
          box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.12);
        }

        .login-footer {
          margin-top: 28px;
          color: #94a3b8;
          font-size: 0.95rem;
          text-align: center;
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

        .error-box,
        .success-box {
          border-radius: 16px;
          padding: 16px;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .error-box {
          background: rgba(244, 63, 94, 0.1);
          border: 1px solid rgba(244, 63, 94, 0.2);
          color: #fee2e2;
        }

        .error-box ul {
          margin: 10px 0 0;
          padding-left: 18px;
        }

        .success-box {
          background: rgba(34, 197, 94, 0.12);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: #d1fae5;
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

        @media (max-width: 540px) {
          .login-card {
            padding: 28px 22px;
          }

          .brand-section {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
