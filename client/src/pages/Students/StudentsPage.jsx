import { useMemo, useState } from "react";
import { LoaderCircle, Plus, RefreshCw, Search, Trash2 } from "lucide-react";
import DataState from "../../components/common/DataState";
import Modal from "../../components/common/Modal";
import PageHeader from "../../components/common/PageHeader";
import StudentForm from "../../components/students/StudentForm";
import StudentTable from "../../components/students/StudentTable";
import useResource from "../../hooks/useResource";
import "../../styles/all.css";
import { studentsApi } from "../../services/api";

function StudentsPage() {
  const { data: students, error, isLoading, load } = useResource(studentsApi);
  const [query, setQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return students;

    return students.filter((student) =>
      [student.name, student.email, student.course].some((value) =>
        value?.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [query, students]);

  const openCreateForm = () => {
    setSelectedStudent(null);
    setActionError("");
    setIsFormOpen(true);
  };

  const openEditForm = (student) => {
    setSelectedStudent(student);
    setActionError("");
    setIsFormOpen(true);
  };

  const handleSave = async (payload) => {
    setIsSaving(true);
    setActionError("");

    try {
      if (selectedStudent) {
        await studentsApi.update(selectedStudent._id, payload);
        setNotice(`${payload.name} was updated.`);
      } else {
        await studentsApi.create(payload);
        setNotice(`${payload.name} was added.`);
      }
      setIsFormOpen(false);
      await load();
    } catch (saveError) {
      setActionError(saveError.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsSaving(true);
    setActionError("");

    try {
      await studentsApi.remove(deleteTarget._id);
      setNotice(`${deleteTarget.name} was removed.`);
      setDeleteTarget(null);
      await load();
    } catch (deleteError) {
      setActionError(deleteError.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Directory"
        title="Students"
        description="Manage student profiles, courses, and contact details."
        action={
          <button className="button button--primary" type="button" onClick={openCreateForm}>
            <Plus size={18} aria-hidden="true" />
            Add student
          </button>
        }
      />

      {notice && (
        <div className="notice" role="status">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")}>
            Dismiss
          </button>
        </div>
      )}

      <section className="data-panel" aria-label="Student directory">
        <div className="data-toolbar">
          <label className="search-field">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search students</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, email, or course"
            />
          </label>
          <span className="result-count">
            {filteredStudents.length} {filteredStudents.length === 1 ? "student" : "students"}
          </span>
        </div>

        {isLoading ? (
          <DataState type="loading" message="Loading students..." />
        ) : error ? (
          <DataState
            type="error"
            message={error}
            action={
              <button className="button button--secondary" type="button" onClick={load}>
                <RefreshCw size={17} aria-hidden="true" />
                Try again
              </button>
            }
          />
        ) : filteredStudents.length ? (
          <StudentTable
            students={filteredStudents}
            onEdit={openEditForm}
            onDelete={(student) => {
              setActionError("");
              setDeleteTarget(student);
            }}
          />
        ) : (
          <DataState
            message={query ? "No students match your search." : "No students have been added yet."}
            action={
              !query && (
                <button className="button button--secondary" type="button" onClick={openCreateForm}>
                  <Plus size={17} aria-hidden="true" />
                  Add first student
                </button>
              )
            }
          />
        )}
      </section>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedStudent ? "Edit student" : "Add student"}
        description="Fields marked by the browser as required must be completed."
      >
        {actionError && <p className="form-error">{actionError}</p>}
        <StudentForm
          initialStudent={selectedStudent}
          isSaving={isSaving}
          onCancel={() => setIsFormOpen(false)}
          onSubmit={handleSave}
        />
      </Modal>

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete student?"
        description={`This will permanently remove ${deleteTarget?.name || "this student"}.`}
      >
        {actionError && <p className="form-error">{actionError}</p>}
        <footer className="form-actions form-actions--standalone">
          <button className="button button--secondary" type="button" onClick={() => setDeleteTarget(null)}>
            Cancel
          </button>
          <button className="button button--danger" type="button" onClick={handleDelete} disabled={isSaving}>
            {isSaving ? (
              <LoaderCircle className="spin" size={18} aria-hidden="true" />
            ) : (
              <Trash2 size={18} aria-hidden="true" />
            )}
            {isSaving ? "Deleting..." : "Delete student"}
          </button>
        </footer>
      </Modal>
    </div>
  );
}

export default StudentsPage;
