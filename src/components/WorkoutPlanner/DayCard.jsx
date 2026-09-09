import React from "react";
import PropTypes from "prop-types";
import Card from "../UI/Card";
import Button from "../UI/Button";

export default function DayCard({
  day,
  exercises,
  onRemoveExercise,
  onLogDay,
}) {
  return (
    <Card title={day}>
      {exercises.length === 0 ? (
        <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
          No exercises scheduled.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1rem 0" }}>
          {exercises.map((item, index) => (
            <li
              key={item.instanceId || index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.5rem 0",
                borderBottom: "1px solid #f1f5f9",
              }}
            >
              <div>
                <span style={{ fontWeight: "500" }}>{item.name}</span>
                <div style={{ fontSize: "0.75rem", color: "#64748b" }}>
                  {item.defaultSets} sets x {item.defaultReps} reps
                </div>
              </div>
              <button
                onClick={() => onRemoveExercise(day, item.instanceId)}
                style={{
                  color: "#ef4444",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}
      {exercises.length > 0 && (
        <Button variant="secondary" onClick={() => onLogDay(day, exercises)}>
          Log Day's Workout
        </Button>
      )}
    </Card>
  );
}

DayCard.propTypes = {
  day: PropTypes.string.isRequired,
  exercises: PropTypes.array.isRequired,
  onRemoveExercise: PropTypes.func.isRequired,
  onLogDay: PropTypes.func.isRequired,
};
