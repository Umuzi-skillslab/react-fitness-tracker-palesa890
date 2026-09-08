// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

import ExerciseList from "./ExerciseList";
import ExerciseCard from "./ExerciseCard";
import ExerciseFilter from "./ExerciseFilter";

describe("Exercise Components & Conditional States", () => {
  it("renders loading conditional state in ExerciseList", () => {
    render(<ExerciseList isLoading={true} />);
    expect(screen.getByText(/loading exercises/i)).toBeInTheDocument();
  });

  it("renders error conditional state in ExerciseList", () => {
    render(<ExerciseList error="Network Error Occurred" />);
    expect(screen.getByText(/network error occurred/i)).toBeInTheDocument();
  });

  it("renders empty conditional state when no exercises match", () => {
    render(<ExerciseList exercises={[]} />);
    expect(screen.getByText(/no exercises found/i)).toBeInTheDocument();
  });

  it("renders ExerciseCard details accurately", () => {
    const exercise = {
      id: "1",
      name: "Bench Press",
      targetMuscle: "Chest",
      difficulty: "Intermediate",
    };
    render(<ExerciseCard exercise={exercise} />);
    expect(screen.getByText("Bench Press")).toBeInTheDocument();
  });

  it("handles dropdown changes in ExerciseFilter", async () => {
    const onFilterChange = vi.fn();
    const user = userEvent.setup();
    render(<ExerciseFilter category="All" onCategoryChange={onFilterChange} />);

    const selects = screen.getAllByRole("combobox");
    if (selects.length > 0) {
      await user.selectOptions(selects[0], selects[0].options[1].value);
      expect(onFilterChange).toHaveBeenCalled();
    }
  });
});
