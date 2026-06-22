import { useMemo, useState } from "react";
import { LoaderCircle, Plus, RefreshCw, Search, Trash2 } from "lucide-react";
import AttendanceForm from "../../components/attendance/AttendanceForm";
import AttendanceTable from "../../components/attendance/AttendanceTable";
import DataState from "../../components/common/DataState";
import Modal from "../../components/common/Modal";
import PageHeader from "../../components/common/PageHeader";
import useResource from "../../hooks/useResource";
import "../../styles/all.css";
import { attendanceApi, studentsApi } from "../../services/api";

function AttendancePage() {
  const {
    data: records,
    error,
    isLoading,
    load,
  } = useResource(attendanceApi);


  const { data: students } = useResource(studentsApi);
  const [query, setQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");


  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return records;

    return records.filter((record) =>
      [record.studentName, record.status].some((value) =>
        value?.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [query, records]);



  const openCreateForm = () => {
    setSelectedRecord(null);
    setActionError("");
    setIsFormOpen(true);
  };


  const openEditForm = (record) => {
    setSelectedRecord(record);
    setActionError("");
    setIsFormOpen(true);
  };


  const handleSave = async (payload) => {
    setIsSaving(true);
    setActionError("");



    
    try {
      if (selectedRecord) {
        await attendanceApi.update(selectedRecord._id, payload);
        setNotice(`Attendance for ${payload.studentName} was updated.`);
      } else {
        await attendanceApi.create(payload);
        setNotice(`Attendance for ${payload.studentName} was added.`);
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
      await attendanceApi.remove(deleteTarget._id);
      setNotice(`Attendance for ${deleteTarget.studentName} was removed.`);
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
        eyebrow="Daily records"
        title="Attendance"
        description="Review and maintain student attendance statuses."
        action={
          <button className="button button--primary" type="button" onClick={openCreateForm}>
            <Plus size={18} aria-hidden="true" />
            Add record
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

      <section className="data-panel" aria-label="Attendance records">
        <div className="data-toolbar">
          <label className="search-field">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search attendance</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search student or status"
            />
          </label>
          <span className="result-count">
            {filteredRecords.length} {filteredRecords.length === 1 ? "record" : "records"}
          </span>
        </div>

        {isLoading ? (
          <DataState type="loading" message="Loading attendance..." />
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
        ) : filteredRecords.length ? (
          <AttendanceTable
            records={filteredRecords}
            onEdit={openEditForm}
            onDelete={(record) => {
              setActionError("");
              setDeleteTarget(record);
            }}
          />
        ) : (
          <DataState
            message={query ? "No attendance records match your search." : "No attendance has been recorded yet."}
            action={
              !query && (
                <button className="button button--secondary" type="button" onClick={openCreateForm}>
                  <Plus size={17} aria-hidden="true" />
                  Add first record
                </button>
              )
            }
          />
        )}
      </section>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedRecord ? "Edit attendance" : "Add attendance"}
        description="Enter a student name and the attendance status to record."
      >
        {actionError && <p className="form-error">{actionError}</p>}
        <AttendanceForm
          initialRecord={selectedRecord}
          isSaving={isSaving}
          onCancel={() => setIsFormOpen(false)}
          onSubmit={handleSave}
          students={students}
        />
      </Modal>

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete attendance record?"
        description={`This will permanently remove the record for ${deleteTarget?.studentName || "this student"}.`}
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
            {isSaving ? "Deleting..." : "Delete record"}
          </button>
        </footer>
      </Modal>
    </div>
  );
}

export default AttendancePage;
