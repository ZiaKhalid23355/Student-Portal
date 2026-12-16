import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import "./styles/App.css";
import "./styles/all.css";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";

import FacultyAppShell from "./components/common/FacultyAppShell";
import StudentAppShell from "./components/common/StudentAppShell";

import LandingPage from "./pages/HomePage/LandingPage";

import LoginPage from "./pages/Authentication/LoginPage";
import RegisterPage from "./pages/Authentication/RegisterPage";
import DemoLoginPage from "./pages/Authentication/DemoLoginPage";

import FacultyDashboard from "./pages/Dashboard/FacultyDashboard";
import StudentDashboard from "./pages/Dashboard/StudentDashboard";

import StudentsPage from "./pages/Students/StudentsPage";
import AttendancePage from "./pages/Attendance/AttendancePage";

import Profile from "./components/students/Profile";

function App() {
return ( <AuthProvider> <BrowserRouter> <Routes>

      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/demo/:role" element={<DemoLoginPage />} />

      {/* ====================================
          FACULTY ROUTES
      ==================================== */}
      <Route
        path="/faculty"
        element={
          <ProtectedRoute role="faculty">
            <FacultyAppShell />
          </ProtectedRoute>
        }
      >
        <Route
          path="dashboard"
          element={<FacultyDashboard />}
        />

        <Route
          path="students"
          element={<StudentsPage />}
        />

        <Route
          path="attendance"
          element={<AttendancePage />}
        />
      </Route>

      {/* ====================================
          STUDENT ROUTES
      ==================================== */}
      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentAppShell />
          </ProtectedRoute>
        }
      >
        <Route
          path="dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="profile"
          element={<Profile />}
        />
      </Route>

      {/* Unknown Routes */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  </BrowserRouter>
</AuthProvider>

);
}

export default App;
