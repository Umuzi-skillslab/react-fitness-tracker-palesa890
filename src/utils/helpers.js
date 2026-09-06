/**
 * Filters an array of exercise objects based on search term, category, and muscle group.
 */
export function filterExercises(
  exercises = [],
  searchTerm = "",
  category = "All",
  muscle = "All",
) {
  return exercises.filter((exercise) => {
    const matchesSearch = exercise.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesCategory =
      category === "All" ||
      exercise.category.toLowerCase() === category.toLowerCase();

    const matchesMuscle =
      muscle === "All" ||
      exercise.targetMuscle.toLowerCase() === muscle.toLowerCase() ||
      (exercise.secondaryMuscles &&
        exercise.secondaryMuscles.some(
          (m) => m.toLowerCase() === muscle.toLowerCase(),
        ));

    return matchesSearch && matchesCategory && matchesMuscle;
  });
}

/**
 * Formats an ISO date string or Date object into a readable date string.
 */
export function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Calculates total volume for a single workout log entry.
 */
export function calculateWorkoutVolume(exercises = []) {
  return exercises.reduce((acc, ex) => {
    const sets = Number(ex.sets || 0);
    const reps = Number(ex.reps || 0);
    const weight = Number(ex.weight || 0);
    return acc + sets * reps * weight;
  }, 0);
}
