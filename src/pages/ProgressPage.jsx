import React from "react";
import PropTypes from "prop-types";
import ProgressChart from "../components/WorkoutLog/ProgressChart";
import Card from "../components/UI/Card";

export default function ProgressPage({ logs }) {
  const totalSessions = logs.length;
  const totalVolume = logs.reduce((acc, log) => {
    return (
      acc +
      log.exercises.reduce(
        (sum, ex) =>
          sum +
          Number(ex.sets || 3) *
            Number(ex.reps || 10) *
            Number(ex.weight || 10),
        0,
      )
    );
  }, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <h2>Fitness Analytics & Progress</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
        }}
      >
        <Card title="Completed Sessions">
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              margin: 0,
              color: "#2563eb",
            }}
          >
            {totalSessions}
          </p>
        </Card>
        <Card title="Cumulative Volume (kg)">
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              margin: 0,
              color: "#10b981",
            }}
          >
            {totalVolume}
          </p>
        </Card>
      </div>
      <ProgressChart logs={logs} />
    </div>
  );
}

ProgressPage.propTypes = {
  logs: PropTypes.array.isRequired,
};
