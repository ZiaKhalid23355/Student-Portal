import "../../styles/all.css";
import { useState } from "react";
import { LoaderCircle, Save } from "lucide-react";

const emptyRecord = {
  studentName: "",
  status: "",
};

function AttendanceForm({ initialRecord, isSaving, onCancel, onSubmit, students }) {
  const [form, setForm] = useState(initialRecord || emptyRecord);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      studentName: form.studentName.trim(),
      status: form.status.trim(),
    });
  };

  
  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field field--wide">
          <span>Student name</span>
          <input
            autoFocus
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            list="student-names"
            placeholder="Choose or enter a student"
            required
          />
          <datalist id="student-names">
            {students.map((student) => (
              <option key={student._id} value={student.name} />
            ))}
          </datalist>
        </label>

        <label className="field field--wide">
          <span>Status</span>
          <input
            name="status"
            value={form.status}
            onChange={handleChange}
            list="attendance-statuses"
            placeholder="e.g. Present"
            required
          />
          <datalist id="attendance-statuses">
            <option value="Present" />
            <option value="Absent" />
            <option value="Late" />
            <option value="Excused" />
          </datalist>
        </label>
      </div>

      <footer className="form-actions">
        <button className="button button--secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="button button--primary" type="submit" disabled={isSaving}>
          {isSaving ? (
            <LoaderCircle className="spin" size={18} aria-hidden="true" />
          ) : (
            <Save size={18} aria-hidden="true" />
          )}
          {isSaving ? "Saving..." : "Save record"}
        </button>
      </footer>
    </form>
  );
}

export default AttendanceForm;
