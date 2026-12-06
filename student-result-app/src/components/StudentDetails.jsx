import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) return null;

  return (
    <section className="panel details-panel">
      <button className="back-button" onClick={onBack}>← Back to students</button>
      <p className="eyebrow">RESULT OVERVIEW</p>
      <h2>Student Details</h2>
      <div className="result-card">
        <div className="avatar">{student.name.charAt(0).toUpperCase()}</div>
        <h3>{student.name}</h3>
        <p className="muted">Section {student.section}</p>
        <div className="result-stats">
          <div><span>Marks</span><strong>{student.marks}<small> / 100</small></strong></div>
          <div><span>Grade</span><strong className="grade-large">{student.grade}</strong></div>
          <div><span>Percentage</span><strong>{student.marks}%</strong></div>
        </div>
      </div>
      <p className="details-footnote">This is a read-only view of the selected student's result.</p>
    </section>
  );
}

export default StudentDetails;
