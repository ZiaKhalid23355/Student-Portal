import facultyImage from "../../assets/Faculty_Student_Login_Page.jpg";
import React from "react";
import { useNavigate } from "react-router-dom";
import useDemoLogin from "../../hooks/useDemoLogin";
import { isDemoMode } from "../../services/demo";
import "../../styles/all.css";

export default function LandingPage() {
  const navigate = useNavigate();
  const demo = useDemoLogin();

  const handleFacultyPortal = () => {
    localStorage.setItem("portalRole", "faculty");
    navigate("/login");
  };

  const handleStudentPortal = () => {
    localStorage.setItem("portalRole", "student");
    navigate("/login");
  };

  // Live demo only: skip typing credentials and open the portal directly
  const demoButton = (role) =>
    isDemoMode && (
      <button
        className="portal-button portal-button--demo"
        type="button"
        disabled={Boolean(demo.loadingRole)}
        onClick={() => demo.signInAsDemo(role)}
      >
        {demo.loadingRole === role ? "Opening demo..." : "Try the demo instantly"}
      </button>
    );

  return (
    <div
      className="landing-page"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0, 0, 0, 0.45),
          rgba(0, 0, 0, 0.45)
        ), url(${facultyImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      <div className="landing-card">
        <h1 className="landing-title">Student Portal</h1>

        <p className="landing-subtitle">
          Welcome. Please select the portal you would like to access.
        </p>

        <div className="portal-grid">
          <div className="portal-card">
            <h2>Faculty Portal</h2>

            <p>
              Manage students, attendance records, courses and academic
              information.
            </p>

            <button
              className="portal-button"
              onClick={handleFacultyPortal}
            >
              Faculty Login
            </button>

            {demoButton("faculty")}
          </div>

          <div className="portal-card">
            <h2>Student Portal</h2>

            <p>
              View attendance, courses, grades and personal academic
              information.
            </p>

            <button
              className="portal-button"
              onClick={handleStudentPortal}
            >
              Student Login
            </button>

            {demoButton("student")}
          </div>
        </div>

        {demo.error && (
          <p className="landing-subtitle" role="alert">
            {demo.error}
          </p>
        )}
      </div>
    </div>
  );
}
