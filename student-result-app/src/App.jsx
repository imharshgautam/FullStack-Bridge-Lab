import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import { getStudents, addStudent, updateStudent, deleteStudent } from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [screen, setScreen] = useState("list");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleLoadStudents() {
    setLoading(true);
    setError("");
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(`${err.message} Make sure JSON Server is running on port 3001.`);
    } finally {
      setLoading(false);
    }
  }

  function handleAdd() {
    setSelectedStudent(null);
    setScreen("form");
    setError("");
  }

  function handleEdit(student) {
    setSelectedStudent(student);
    setScreen("form");
    setError("");
  }

  async function handleFormSubmit(studentData) {
    setSaving(true);
    setError("");
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        alert("Student updated successfully! Click 'Load Students' to refresh the list.");
      } else {
        await addStudent(studentData);
        alert("Student added successfully! Click 'Load Students' to refresh the list.");
      }
      setScreen("list");
      setSelectedStudent(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(`Are you sure you want to delete ${student.name}?`);
    if (!confirmed) return;

    setError("");
    try {
      await deleteStudent(student.id);
      alert("Student deleted successfully! Click 'Load Students' to refresh the list.");
    } catch (err) {
      setError(err.message);
    }
  }

  function handleView(student) {
    setSelectedStudent(student);
    setScreen("details");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">SR</div>
          <div><strong>Result<span>Board</span></strong><small>STUDENT MANAGEMENT</small></div>
        </div>
        <span className="topbar-tag">React + JSON Server</span>
      </header>

      <div className="page-content">
        <div className="welcome">
          <div>
            <p className="eyebrow">ACADEMIC DASHBOARD</p>
            <h1>Student Result Manager</h1>
            <p className="muted">A simple place to manage student records and academic results.</p>
          </div>
          <div className="welcome-icon">▣</div>
        </div>

        {error && <div className="error-message" role="alert">{error}</div>}

        {screen === "list" && (
          <StudentList
            students={students}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
            onLoad={handleLoadStudents}
            loading={loading}
          />
        )}

        {screen === "form" && (
          <StudentForm
            key={selectedStudent ? selectedStudent.id : "new"}
            student={selectedStudent}
            onSubmit={handleFormSubmit}
            onCancel={() => { setScreen("list"); setSelectedStudent(null); }}
            saving={saving}
          />
        )}

        {screen === "details" && (
          <StudentDetails student={selectedStudent} onBack={() => setScreen("list")} />
        )}
      </div>
      <footer>Student Result Manager <span>•</span> Built with React and JSON Server</footer>
    </main>
  );
}

export default App;
