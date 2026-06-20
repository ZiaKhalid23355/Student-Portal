import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/App.css";
import AppShell from "./components/common/AppShell";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import StudentsPage from "./pages/Students/StudentsPage";
import AttendancePage from "./pages/Attendance/AttendancePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="attendance" element={<AttendancePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
