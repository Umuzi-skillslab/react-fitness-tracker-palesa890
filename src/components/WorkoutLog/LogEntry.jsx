import React from "react";
import PropTypes from "prop-types";
import Card from "../UI/Card";

export default function LogEntry({ log }) {
  const { date, day, exercises } = log;

  return (
    <Card title={`${day} - ${new Date(date).toLocaleDateString()}`}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          fontSize: "0.9rem",
        }}
      >
        <thead>
          <tr style={{ borderBottom: "2px solid #cbd5e1", color: "#475569" }}>
            <th style={{ padding: "0.5rem 0" }}>Exercise</th>
            <th>Sets</th>
            <th>Reps</th>
            <th>Weight (kg)</th>
          </tr>
        </thead>
        <tbody>
          {exercises.map((ex, idx) => (
            <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9" }}>
              <td style={{ padding: "0.5rem 0", fontWeight: "500" }}>
                {ex.name}
              </td>
              <td>{ex.sets || ex.defaultSets}</td>
              <td>{ex.reps || ex.defaultReps}</td>
              <td>{ex.weight || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

LogEntry.propTypes = {
  log: PropTypes.shape({
    date: PropTypes.string.isRequired,
    day: PropTypes.string.isRequired,
    exercises: PropTypes.array.isRequired,
  }).isRequired,
};
