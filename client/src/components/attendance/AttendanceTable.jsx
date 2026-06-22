import "../../styles/all.css";
import { Pencil, Trash2 } from "lucide-react";

function getStatusClass(status = "") {
  const normalized = status.toLowerCase();
  if (normalized === "present") return "status-badge--success";
  if (normalized === "absent") return "status-badge--danger";
  if (normalized === "late") return "status-badge--warning";
  return "status-badge--neutral";
}

function AttendanceTable({ onDelete, onEdit, records }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Status</th>
            <th className="table-actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record._id}>
              <td data-label="Student">
                <strong>{record.studentName || "Unnamed student"}</strong>
              </td>
              <td data-label="Status">
                <span className={`status-badge ${getStatusClass(record.status)}`}>
                  {record.status || "Not set"}
                </span>
              </td>
              <td data-label="Actions">
                <div className="row-actions">
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => onEdit(record)}
                    aria-label={`Edit attendance for ${record.studentName}`}
                    title="Edit attendance"
                  >
                    <Pencil size={17} aria-hidden="true" />
                  </button>
                  <button
                    className="icon-button icon-button--danger"
                    type="button"
                    onClick={() => onDelete(record)}
                    aria-label={`Delete attendance for ${record.studentName}`}
                    title="Delete attendance"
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

export default AttendanceTable;
