import facultyImage from "../../assets/Faculty_Student_Login_Page.jpg";
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/all.css";

export default function LandingPage() {
  const navigate = useNavigate();

  const handleFacultyPortal = () => {
    localStorage.setItem("portalRole", "faculty");
    navigate("/login");
  };

  const handleStudentPortal = () => {
    localStorage.setItem("portalRole", "student");
    navigate("/login");
  };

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
          </div>
        </div>
      </div>
    </div>
  );
}