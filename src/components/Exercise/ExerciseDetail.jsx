import React, { useState } from "react";
import PropTypes from "prop-types";
import VideoPlayer from "../Media/VideoPlayer";
import AudioPlayer from "../Media/AudioPlayer";
import Button from "../UI/Button";
import Badge from "../UI/Badge";

export default function ExerciseDetail({ exercise, onBack, onAddToPlan }) {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  if (!exercise) return <div>No exercise data found.</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddToPlan(selectedDay, exercise);
    alert(`Added ${exercise.name} to ${selectedDay}!`);
  };

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "1.5rem",
        borderRadius: "10px",
        border: "1px solid #e2e8f0",
      }}
    >
      <Button variant="outline" onClick={onBack}>
        &larr; Back to Catalog
      </Button>

      <h2 style={{ marginTop: "1rem", color: "#0f172a" }}>{exercise.name}</h2>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <Badge label={exercise.category} type="category" />
        <Badge label={exercise.targetMuscle} type="muscle" />
        <Badge label={exercise.difficulty} type="difficulty" />
      </div>

      <p style={{ color: "#475569", lineHeight: "1.6" }}>
        {exercise.description}
      </p>

      <h3>Execution Instructions</h3>
      <ol style={{ paddingLeft: "1.25rem", color: "#334155" }}>
        {exercise.instructions.map((step, idx) => (
          <li key={idx} style={{ marginBottom: "0.5rem" }}>
            {step}
          </li>
        ))}
      </ol>

      <VideoPlayer
        videoUrl={exercise.videoUrl}
        title={`${exercise.name} Demo`}
      />
      <AudioPlayer
        audioUrl={exercise.audioUrl}
        trackTitle="Motivational Focus Track"
      />

      <form
        onSubmit={handleSubmit}
        style={{
          marginTop: "1.5rem",
          display: "flex",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <label htmlFor="planner-day" style={{ fontWeight: "600" }}>
          Schedule for Day:
        </label>
        <select
          id="planner-day"
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
          }}
        >
          {days.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
        <Button type="submit" variant="primary">
          Add to Planner
        </Button>
      </form>
    </div>
  );
}

ExerciseDetail.propTypes = {
  exercise: PropTypes.object,
  onBack: PropTypes.func.isRequired,
  onAddToPlan: PropTypes.func.isRequired,
};
