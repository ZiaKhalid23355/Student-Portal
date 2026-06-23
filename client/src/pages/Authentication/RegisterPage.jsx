import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../services/api";
import "../../styles/all.css";

// RegisterPage component allows new users to create an account.
// All authentication logic is preserved; only CSS has been moved to auth.css.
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
          {/* <div className="brand-icon">SP</div> */}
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
    </div>
  );
}
