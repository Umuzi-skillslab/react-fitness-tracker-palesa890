import React from "react";
import PropTypes from "prop-types";
import Badge from "../UI/Badge";
import Button from "../UI/Button";

export default function ExerciseCard({ exercise, onSelect, onAddToPlan }) {
  const { name, category, targetMuscle, difficulty } = exercise;

  return (
    <div
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        padding: "1.25rem",
        backgroundColor: "#fff",
      }}
    >
      <h4 style={{ margin: "0 0 0.5rem 0", color: "#0f172a" }}>{name}</h4>
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <Badge label={category} type="category" />
        <Badge label={targetMuscle} type="muscle" />
        <Badge label={difficulty} type="difficulty" />
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Button variant="primary" onClick={() => onSelect(exercise.id)}>
          View Form
        </Button>
        <Button variant="outline" onClick={() => onAddToPlan(exercise)}>
          + Add
        </Button>
      </div>
    </div>
  );
}

ExerciseCard.propTypes = {
  exercise: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    targetMuscle: PropTypes.string.isRequired,
    difficulty: PropTypes.string.isRequired,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
  onAddToPlan: PropTypes.func.isRequired,
};
