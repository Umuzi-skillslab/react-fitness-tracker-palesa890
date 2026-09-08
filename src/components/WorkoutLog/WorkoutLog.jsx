import React, { useState } from "react";
import PropTypes from "prop-types";
import LogEntry from "./LogEntry";
import Button from "../UI/Button";

export default function WorkoutLog({ logs, onAddManualLog }) {
  const [showForm, setShowForm] = useState(false);
  const [exerciseName, setExerciseName] = useState("");
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!exerciseName.trim()) return;

    const newLog = {
      date: new Date().toISOString(),
      day: new Date().toLocaleDateString("en-US", { weekday: "long" }),
      exercises: [
        {
          name: exerciseName,
          sets: Number(sets),
          reps: Number(reps),
          weight: Number(weight),
        },
      ],
    };

    onAddManualLog(newLog);
    setExerciseName("");
    setShowForm(false);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <h2>Workout History</h2>
        <Button variant="primary" onClick={() => setShowForm((prev) => !prev)}>
          {showForm ? "Cancel" : "+ Quick Log Entry"}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "#f8fafc",
            padding: "1rem",
            borderRadius: "8px",
            marginBottom: "1.5rem",
            border: "1px solid #cbd5e1",
          }}
        >
          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            }}
          >
            <div>
              <label
                htmlFor="ex-name"
                style={{ display: "block", fontSize: "0.85rem" }}
              >
                Exercise Name
              </label>
              <input
                id="ex-name"
                type="text"
                value={exerciseName}
                onChange={(e) => setExerciseName(e.target.value)}
                required
                style={{ width: "100%", padding: "0.5rem" }}
              />
            </div>
            <div>
              <label
                htmlFor="ex-sets"
                style={{ display: "block", fontSize: "0.85rem" }}
              >
                Sets
              </label>
              <input
                id="ex-sets"
                type="number"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
                style={{ width: "100%", padding: "0.5rem" }}
              />
            </div>
            <div>
              <label
                htmlFor="ex-reps"
                style={{ display: "block", fontSize: "0.85rem" }}
              >
                Reps
              </label>
              <input
                id="ex-reps"
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                style={{ width: "100%", padding: "0.5rem" }}
              />
            </div>
            <div>
              <label
                htmlFor="ex-weight"
                style={{ display: "block", fontSize: "0.85rem" }}
              >
                Weight (kg)
              </label>
              <input
                id="ex-weight"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                style={{ width: "100%", padding: "0.5rem" }}
              />
            </div>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <Button type="submit" variant="primary">
              Save Entry
            </Button>
          </div>
        </form>
      )}

      {logs.length === 0 ? (
        <p style={{ color: "#64748b" }}>No completed workouts logged yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {logs.map((log, index) => (
            <LogEntry key={index} log={log} />
          ))}
        </div>
      )}
    </div>
  );
}

WorkoutLog.propTypes = {
  logs: PropTypes.array.isRequired,
  onAddManualLog: PropTypes.func.isRequired,
};
