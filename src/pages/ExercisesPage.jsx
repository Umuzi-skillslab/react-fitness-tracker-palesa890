import React, { useState } from "react";
import PropTypes from "prop-types";
import SearchBar from "../components/UI/SearchBar";
import ExerciseFilter from "../components/Exercise/ExerciseFilter";
import ExerciseList from "../components/Exercise/ExerciseList";
import ExerciseDetail from "../components/Exercise/ExerciseDetail";
import { EXERCISES } from "../data/exercisesData";
import { filterExercises } from "../utils/helpers";

export default function ExercisesPage({ onAddToPlan }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedMuscle, setSelectedMuscle] = useState("All");
  const [activeExerciseId, setActiveExerciseId] = useState(null);

  const filteredExercises = filterExercises(
    EXERCISES,
    searchTerm,
    selectedCategory,
    selectedMuscle,
  );
  const activeExercise = EXERCISES.find((ex) => ex.id === activeExerciseId);

  if (activeExercise) {
    return (
      <ExerciseDetail
        exercise={activeExercise}
        onBack={() => setActiveExerciseId(null)}
        onAddToPlan={onAddToPlan}
      />
    );
  }

  return (
    <div>
      <h2>Browse Exercise Library</h2>
      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search exercises by name..."
      />
      <ExerciseFilter
        category={selectedCategory}
        muscle={selectedMuscle}
        onCategoryChange={setSelectedCategory}
        onMuscleChange={setSelectedMuscle}
      />
      <ExerciseList
        exercises={filteredExercises}
        onSelectExercise={setActiveExerciseId}
        onAddToPlan={(ex) => onAddToPlan("Monday", ex)}
      />
    </div>
  );
}

ExercisesPage.propTypes = {
  onAddToPlan: PropTypes.func.isRequired,
};
