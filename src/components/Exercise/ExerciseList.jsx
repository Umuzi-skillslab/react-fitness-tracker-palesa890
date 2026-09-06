import React from "react";
import PropTypes from "prop-types";
import ExerciseCard from "./ExerciseCard";

export default function ExerciseList({
  exercises,
  onSelectExercise,
  onAddToPlan,
}) {
  if (exercises.length === 0) {
    return (
      <p style={{ color: "#64748b", textAlign: "center", padding: "2rem" }}>
        No exercises found matching your filter criteria.
      </p>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1.25rem",
        marginTop: "1rem",
      }}
    >
      {exercises.map((exercise) => (
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
          onSelect={onSelectExercise}
          onAddToPlan={onAddToPlan}
        />
      ))}
    </div>
  );
}

ExerciseList.propTypes = {
  exercises: PropTypes.array.isRequired,
  onSelectExercise: PropTypes.func.isRequired,
  onAddToPlan: PropTypes.func.isRequired,
};
