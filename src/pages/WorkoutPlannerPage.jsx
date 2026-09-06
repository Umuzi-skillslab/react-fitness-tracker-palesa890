import React from "react";
import PropTypes from "prop-types";
import WorkoutPlanner from "../components/WorkoutPlanner/WorkoutPlanner";

export default function WorkoutPlannerPage({
  plannerData,
  onLogWorkout,
  onRemoveExercise,
}) {
  const handleLogDay = (day, exercises) => {
    if (exercises.length === 0) return;
    const logEntry = {
      date: new Date().toISOString(),
      day,
      exercises,
    };
    onLogWorkout(logEntry);
    alert(`Logged ${exercises.length} exercises from ${day} to history!`);
  };

  return (
    <div>
      <WorkoutPlanner
        plannerData={plannerData}
        onRemoveExercise={onRemoveExercise}
        onLogDay={handleLogDay}
      />
    </div>
  );
}

WorkoutPlannerPage.propTypes = {
  plannerData: PropTypes.object.isRequired,
  onLogWorkout: PropTypes.func.isRequired,
  onRemoveExercise: PropTypes.func.isRequired,
};
