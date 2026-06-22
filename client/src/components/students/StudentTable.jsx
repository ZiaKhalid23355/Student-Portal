import "../../styles/all.css";
import { Mail, Pencil, Trash2 } from "lucide-react";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "ST";
}

function StudentTable({ onDelete, onEdit, students }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Age</th>
            <th className="table-actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td data-label="Student">
                <div className="student-cell">
                  <span className="avatar" aria-hidden="true">
                    {getInitials(student.name)}
                  </span>
                  <div>
                    <strong>{student.name || "Unnamed student"}</strong>
                    <span>
                      <Mail size={13} aria-hidden="true" />
                      {student.email || "No email"}
                    </span>
                  </div>
                </div>
              </td>
              <td data-label="Course">
                <span className="course-label">{student.course || "Not assigned"}</span>
              </td>
              <td data-label="Age">{student.age || "—"}</td>
              <td data-label="Actions">
                <div className="row-actions">
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => onEdit(student)}
                    aria-label={`Edit ${student.name}`}
                    title="Edit student"
                  >
                    <Pencil size={17} aria-hidden="true" />
                  </button>
                  <button
                    className="icon-button icon-button--danger"
                    type="button"
                    onClick={() => onDelete(student)}
                    aria-label={`Delete ${student.name}`}
                    title="Delete student"
                  >
                    <Trash2 size={17} aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
