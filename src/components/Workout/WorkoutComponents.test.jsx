// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

import DayCard from "../WorkoutPlanner/DayCard";
import LogEntry from "../WorkoutLog/LogEntry";

describe("Workout Logs & Planning", () => {
  it("renders DayCard title and triggers log workout callback", async () => {
    const handleLog = vi.fn();
    const user = userEvent.setup();
    const dayData = { day: "Monday", exercises: [] };

    render(
      <DayCard
        day={dayData.day}
        exercises={dayData.exercises}
        onLogDay={handleLog}
      />,
    );
    expect(screen.getByText("Monday")).toBeInTheDocument();

    const logBtn = screen.getByRole("button", { name: /log workout/i });
    await user.click(logBtn);
    expect(handleLog).toHaveBeenCalled();
  });

  it("renders LogEntry workout record details", () => {
    const mockExercises = [{ name: "Deadlift", sets: 3, reps: 5, weight: 225 }];
    render(
      <LogEntry date="2026-09-08" day="Tuesday" exercises={mockExercises} />,
    );
    expect(screen.getByText(/deadlift/i)).toBeInTheDocument();
  });
});
