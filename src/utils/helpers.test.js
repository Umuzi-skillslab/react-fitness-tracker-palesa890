import { describe, it, expect } from "vitest";
import { filterExercises, calculateWorkoutVolume } from "./helpers";

const sampleExercises = [
  { id: "1", name: "Bench Press", category: "Strength", targetMuscle: "Chest" },
  { id: "2", name: "Squat", category: "Strength", targetMuscle: "Quadriceps" },
  { id: "3", name: "Plank", category: "Core", targetMuscle: "Abs" },
];

describe("Helper Utilities", () => {
  it("filters exercises by search term correctly", () => {
    const results = filterExercises(sampleExercises, "bench");
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe("Bench Press");
  });

  it("filters exercises by category", () => {
    const results = filterExercises(sampleExercises, "", "Core");
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe("Plank");
  });

  it("calculates total volume correctly", () => {
    const workout = [
      { sets: 3, reps: 10, weight: 100 }, // 3000
      { sets: 4, reps: 8, weight: 50 }, // 1600
    ];
    expect(calculateWorkoutVolume(workout)).toBe(4600);
  });
});
