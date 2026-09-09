import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

import DayCard from "./DayCard";
import WorkoutPlanner from "./WorkoutPlanner";

describe("Workout Planner Folder Component Suite", () => {
  const mockExercises = [
    { instanceId: "101", name: "Bench Press", defaultSets: 4, defaultReps: 10 },
    { instanceId: "102", name: "Incline Fly", defaultSets: 3, defaultReps: 12 },
  ];

  const emptyPlannerData = {
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: [],
  };

  const populatedPlannerData = {
    ...emptyPlannerData,
    Monday: mockExercises,
  };

  // Mocks for callbacks
  const mockOnRemoveExercise = vi.fn();
  const mockOnLogDay = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // --- DayCard Tests ---

  // 1. Render empty state in DayCard
  it("renders DayCard with day title and 'No exercises scheduled' when list is empty", () => {
    render(
      <DayCard
        day="Monday"
        exercises={[]}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    expect(screen.getByText("Monday")).toBeInTheDocument();
    expect(screen.getByText(/no exercises scheduled/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /log day's workout/i }),
    ).not.toBeInTheDocument();
  });

  // 2. Render populated exercises in DayCard
  it("renders scheduled exercise names, sets, and reps inside DayCard", () => {
    render(
      <DayCard
        day="Monday"
        exercises={mockExercises}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    expect(screen.getByText("Bench Press")).toBeInTheDocument();
    expect(screen.getByText("4 sets x 10 reps")).toBeInTheDocument();
    expect(screen.getByText("Incline Fly")).toBeInTheDocument();
    expect(screen.getByText("3 sets x 12 reps")).toBeInTheDocument();
  });

  // 3. Trigger remove exercise in DayCard
  it("calls onRemoveExercise with correct day and instanceId when remove button is clicked", async () => {
    const user = userEvent.setup();
    render(
      <DayCard
        day="Monday"
        exercises={mockExercises}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    const removeButtons = screen.getAllByRole("button", { name: "×" });
    await user.click(removeButtons[0]);

    expect(mockOnRemoveExercise).toHaveBeenCalledTimes(1);
    expect(mockOnRemoveExercise).toHaveBeenCalledWith("Monday", "101");
  });

  // 4. Trigger log day in DayCard
  it("calls onLogDay with day name and exercise array when 'Log Day's Workout' button is clicked", async () => {
    const user = userEvent.setup();
    render(
      <DayCard
        day="Monday"
        exercises={mockExercises}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    const logButton = screen.getByRole("button", {
      name: /log day's workout/i,
    });
    await user.click(logButton);

    expect(mockOnLogDay).toHaveBeenCalledTimes(1);
    expect(mockOnLogDay).toHaveBeenCalledWith("Monday", mockExercises);
  });

  // 5. Index key fallback safety in DayCard
  it("renders exercises properly using array index when instanceId is missing", () => {
    const exercisesWithoutId = [
      { name: "Squats", defaultSets: 3, defaultReps: 8 },
    ];

    render(
      <DayCard
        day="Leg Day"
        exercises={exercisesWithoutId}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    expect(screen.getByText("Squats")).toBeInTheDocument();
    expect(screen.getByText("3 sets x 8 reps")).toBeInTheDocument();
  });

  // --- WorkoutPlanner Tests ---

  // 6. Render main heading in WorkoutPlanner
  it("renders main 'Weekly Workout Planner' header", () => {
    render(
      <WorkoutPlanner
        plannerData={emptyPlannerData}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    expect(
      screen.getByRole("heading", { name: /weekly workout planner/i }),
    ).toBeInTheDocument();
  });

  // 7. Render all 7 days in WorkoutPlanner
  it("renders DayCards for all 7 days of the week", () => {
    render(
      <WorkoutPlanner
        plannerData={emptyPlannerData}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    const days = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];

    days.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  // 8. Pass exercises to specific day in WorkoutPlanner
  it("displays exercises under the correct day card in WorkoutPlanner", () => {
    render(
      <WorkoutPlanner
        plannerData={populatedPlannerData}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    expect(screen.getByText("Bench Press")).toBeInTheDocument();
    expect(screen.getByText("Incline Fly")).toBeInTheDocument();
  });

  // 9. Prop propagation check in WorkoutPlanner
  it("propagates onRemoveExercise callback through DayCard components", async () => {
    const user = userEvent.setup();
    render(
      <WorkoutPlanner
        plannerData={populatedPlannerData}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    const removeButton = screen.getAllByRole("button", { name: "×" })[0];
    await user.click(removeButton);

    expect(mockOnRemoveExercise).toHaveBeenCalledWith("Monday", "101");
  });

  // 10. Empty object fallback handling in WorkoutPlanner
  it("falls back gracefully when plannerData missing keys", () => {
    const incompletePlannerData = {
      Monday: mockExercises,
    };

    render(
      <WorkoutPlanner
        plannerData={incompletePlannerData}
        onRemoveExercise={mockOnRemoveExercise}
        onLogDay={mockOnLogDay}
      />,
    );

    // Monday has exercise
    expect(screen.getByText("Bench Press")).toBeInTheDocument();

    // Tuesday falls back safely to empty state without throwing error
    expect(screen.getByText("Tuesday")).toBeInTheDocument();
  });
});
