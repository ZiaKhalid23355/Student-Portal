import { useEffect, useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import useDemoLogin from "../../hooks/useDemoLogin";
import { demoAccounts, isDemoMode } from "../../services/demo";
import "../../styles/all.css";

// Direct demo links: /demo/faculty and /demo/student sign in with the
// matching demo account and open that portal.
export default function DemoLoginPage() {
  const { role } = useParams();
  const { signInAsDemo, error } = useDemoLogin();
  const started = useRef(false);
  const isValidRole = isDemoMode && Boolean(demoAccounts[role]);

  useEffect(() => {
    if (isValidRole && !started.current) {
      started.current = true;
      signInAsDemo(role);
    }
  }, [isValidRole, role, signInAsDemo]);

  if (!isValidRole) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="brand-section">
          <div>
            <h1>{role === "faculty" ? "Faculty" : "Student"} demo</h1>
            <p>{error ? "The demo could not be opened." : "Signing you in to the demo..."}</p>
          </div>
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error} <Link to="/login" className="secondary-link">Go to login</Link>
          </div>
        )}
      </div>
    </div>
  );
}
