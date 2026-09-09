import React from "react";
import PropTypes from "prop-types";

export default function ProgressChart({ logs }) {
  if (!logs || logs.length === 0) {
    return (
      <p style={{ color: "#64748b" }}>
        Log workouts to visualize your volume progress graph.
      </p>
    );
  }

  const volumes = logs.map((log) =>
    log.exercises.reduce(
      (sum, ex) =>
        sum +
        Number(ex.sets || 3) * Number(ex.reps || 10) * Number(ex.weight || 10),
      0,
    ),
  );

  const maxVolume = Math.max(...volumes, 100);

  return (
    <div
      style={{
        padding: "1.5rem",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        border: "1px solid #e2e8f0",
      }}
    >
      <h3>Training Volume History</h3>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          height: "180px",
          gap: "1rem",
          marginTop: "1rem",
          borderBottom: "2px solid #cbd5e1",
        }}
      >
        {volumes.map((vol, index) => {
          const heightPercent = Math.min((vol / maxVolume) * 100, 100);
          return (
            <div
              key={index}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "#64748b",
                  marginBottom: "0.25rem",
                }}
              >
                {vol}
              </span>
              <div
                style={{
                  width: "100%",
                  maxWidth: "40px",
                  height: `${heightPercent}%`,
                  backgroundColor: "#2563eb",
                  borderRadius: "4px 4px 0 0",
                  transition: "height 0.3s ease",
                }}
              />
              <span
                style={{
                  fontSize: "0.7rem",
                  color: "#94a3b8",
                  marginTop: "0.5rem",
                }}
              >
                S{index + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

ProgressChart.propTypes = {
  logs: PropTypes.array.isRequired,
};
