import React from "react";
import PropTypes from "prop-types";

export default function ExerciseFilter({
  category,
  muscle,
  onCategoryChange,
  onMuscleChange,
}) {
  const categories = [
    "All",
    "Strength",
    "Calisthenics",
    "Hypertrophy",
    "Cardio",
  ];
  const muscles = ["All", "Chest", "Legs", "Back", "Arms", "Core", "Shoulders"];

  return (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        flexWrap: "wrap",
        margin: "1rem 0",
      }}
    >
      <div>
        <label
          htmlFor="category-select"
          style={{ fontWeight: "bold", marginRight: "0.5rem" }}
        >
          Category:
        </label>
        <select
          id="category-select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
          }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="muscle-select"
          style={{ fontWeight: "bold", marginRight: "0.5rem" }}
        >
          Muscle Group:
        </label>
        <select
          id="muscle-select"
          value={muscle}
          onChange={(e) => onMuscleChange(e.target.value)}
          style={{
            padding: "0.5rem",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
          }}
        >
          {muscles.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

ExerciseFilter.propTypes = {
  category: PropTypes.string.isRequired,
  muscle: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  onMuscleChange: PropTypes.func.isRequired,
};
