import React from "react";

function StudentList({ students, onAdd, onEdit, onDelete, onView, onLoad, loading }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STUDENT RECORDS</p>
          <h2>All Students</h2>
          <p className="muted">Load and manage student result information.</p>
        </div>
        <div className="toolbar">
          <button className="button button-secondary" onClick={onLoad} disabled={loading}>
            {loading ? "Loading..." : "↻ Load Students"}
          </button>
          <button className="button button-primary" onClick={onAdd}>＋ Add Student</button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">▤</div>
          <h3>No students to display</h3>
          <p>Click “Load Students” to fetch records from JSON Server.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>Name</th><th>Section</th><th>Marks</th><th>Grade</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td className="muted">{index + 1}</td>
                  <td className="student-name">{student.name}</td>
                  <td><span className="section-pill">{student.section}</span></td>
                  <td>{student.marks}/100</td>
                  <td><span className="grade-pill">{student.grade}</span></td>
                  <td>
                    <div className="actions">
                      <button className="small-button view" onClick={() => onView(student)}>View</button>
                      <button className="small-button edit" onClick={() => onEdit(student)}>Edit</button>
                      <button className="small-button delete" onClick={() => onDelete(student)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="table-note">Showing {students.length} student{students.length === 1 ? "" : "s"} currently loaded.</p>
    </section>
  );
}

export default StudentList;
