import {
  User,
  Mail,
  GraduationCap,
  Building2,
  Calendar,
  ClipboardCheck,
} from "lucide-react";

import "../../styles/all.css";

function Profile() {
  const student = {
    name: "John Doe",
    studentId: "STU001",
    email: "john.doe@studentportal.com",
    course: "BSc Information Technology",
    department: "Computing",
    year: "Year 2",
    attendance: "95%",
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="page-header__eyebrow">
            Student Portal
          </span>

          <h1>My Profile</h1>

          <p>
            View your academic profile and
            enrollment information.
          </p>
        </div>
      </div>

      <section className="chart-panel profile-panel">
        <div className="profile-avatar">
          <User size={42} />
        </div>

        <div className="profile-details">
          <div className="profile-row">
            <User size={18} />
            <span>
              <strong>Name:</strong>{" "}
              {student.name}
            </span>
          </div>

          <div className="profile-row">
            <GraduationCap size={18} />
            <span>
              <strong>Student ID:</strong>{" "}
              {student.studentId}
            </span>
          </div>

          <div className="profile-row">
            <Mail size={18} />
            <span>
              <strong>Email:</strong>{" "}
              {student.email}
            </span>
          </div>

          <div className="profile-row">
            <GraduationCap size={18} />
            <span>
              <strong>Course:</strong>{" "}
              {student.course}
            </span>
          </div>

          <div className="profile-row">
            <Building2 size={18} />
            <span>
              <strong>Department:</strong>{" "}
              {student.department}
            </span>
          </div>

          <div className="profile-row">
            <Calendar size={18} />
            <span>
              <strong>Academic Year:</strong>{" "}
              {student.year}
            </span>
          </div>

          <div className="profile-row">
            <ClipboardCheck size={18} />
            <span>
              <strong>Attendance:</strong>{" "}
              {student.attendance}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;