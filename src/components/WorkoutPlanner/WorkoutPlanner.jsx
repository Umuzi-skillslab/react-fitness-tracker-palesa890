import React from "react";
import PropTypes from "prop-types";
import DayCard from "./DayCard";

export default function WorkoutPlanner({
  plannerData,
  onRemoveExercise,
  onLogDay,
}) {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div>
      <h2>Weekly Workout Planner</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        {days.map((day) => (
          <DayCard
            key={day}
            day={day}
            exercises={plannerData[day] || []}
            onRemoveExercise={onRemoveExercise}
            onLogDay={onLogDay}
          />
        ))}
      </div>
    </div>
  );
}

WorkoutPlanner.propTypes = {
  plannerData: PropTypes.object.isRequired,
  onRemoveExercise: PropTypes.func.isRequired,
  onLogDay: PropTypes.func.isRequired,
};
