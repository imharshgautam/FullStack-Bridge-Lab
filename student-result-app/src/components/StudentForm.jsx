import React, { useState } from "react";

function StudentForm({ student, onSubmit, onCancel, saving }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? String(student.marks) : "");
  const [grade, setGrade] = useState(student ? student.grade : "");

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: Number(marks),
      grade: grade.trim().toUpperCase()
    });
  }

  return (
    <section className="panel form-panel">
      <p className="eyebrow">{student ? "UPDATE RECORD" : "NEW RECORD"}</p>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>
      <p className="muted">{student ? "Make changes to the student's result details." : "Enter the details below to create a student record."}</p>

      <form onSubmit={handleSubmit} className="student-form">
        <label>
          Student Name
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Aarav Sharma" required />
        </label>
        <div className="form-grid">
          <label>
            Section
            <input value={section} onChange={e => setSection(e.target.value)} placeholder="e.g. A" required maxLength="5" />
          </label>
          <label>
            Marks (out of 100)
            <input type="number" value={marks} onChange={e => setMarks(e.target.value)} placeholder="e.g. 85" min="0" max="100" required />
          </label>
        </div>
        <label>
          Grade
          <select value={grade} onChange={e => setGrade(e.target.value)} required>
            <option value="">Select grade</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="F">F</option>
          </select>
        </label>
        <div className="form-actions">
          <button type="button" className="button button-secondary" onClick={onCancel}>Cancel</button>
          <button type="submit" className="button button-primary" disabled={saving}>
            {saving ? "Saving..." : student ? "Save Changes" : "Add Student"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
