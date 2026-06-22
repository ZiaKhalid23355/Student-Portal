import "../../styles/all.css";
import { useState } from "react";
import { LoaderCircle, Save } from "lucide-react";

const emptyStudent = {
  name: "",
  email: "",
  course: "",
  age: "",
};

function StudentForm({ initialStudent, isSaving, onCancel, onSubmit }) {
  const [form, setForm] = useState(initialStudent || emptyStudent);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      course: form.course.trim(),
      age: Number(form.age),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field field--wide">
          <span>Full name</span>
          <input
            autoFocus
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Maya Johnson"
            required
          />
        </label>

        <label className="field field--wide">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="maya@example.com"
            required
          />
        </label>

        <label className="field">
          <span>Course</span>
          <input
            name="course"
            value={form.course}
            onChange={handleChange}
            placeholder="Computer Science"
            required
          />
        </label>

        <label className="field">
          <span>Age</span>
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            min="1"
            max="120"
            placeholder="20"
            required
          />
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
          {isSaving ? "Saving..." : "Save student"}
        </button>
      </footer>
    </form>
  );
}

export default StudentForm;
