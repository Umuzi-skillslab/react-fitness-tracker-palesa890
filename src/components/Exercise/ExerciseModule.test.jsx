import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";

import ExerciseCard from "./ExerciseCard";
import ExerciseList from "./ExerciseList";
import ExerciseFilter from "./ExerciseFilter";

// Helper to wrap components that use React Router Links
const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("Exercise Components & Conditional States", () => {
  const mockExercise = {
    id: "1",
    name: "Push Up",
    category: "Calisthenics",
    bodyPart: "Chest",
  };

  // --- ExerciseCard Tests ---
  it("renders ExerciseCard details accurately", () => {
    renderWithRouter(<ExerciseCard exercise={mockExercise} />);

    expect(screen.getByText("Push Up")).toBeInTheDocument();
    expect(screen.getByText("Calisthenics")).toBeInTheDocument();
    expect(screen.getByText(/view form/i)).toBeInTheDocument();
  });

  it("triggers onAddToPlan when 'Add to Plan' button is clicked", async () => {
    const user = userEvent.setup();
    const handleAddToPlan = vi.fn();

    renderWithRouter(
      <ExerciseCard exercise={mockExercise} onAddToPlan={handleAddToPlan} />,
    );

    const addButton = screen.getByRole("button", { name: /add to plan/i });
    await user.click(addButton);

    expect(handleAddToPlan).toHaveBeenCalledWith(mockExercise);
  });

  // --- ExerciseList Tests ---
  it("renders loading conditional state in ExerciseList", () => {
    render(<ExerciseList loading={true} />);
    expect(screen.getByText(/loading exercises/i)).toBeInTheDocument();
  });

  it("renders error conditional state in ExerciseList", () => {
    render(<ExerciseList error="Failed to fetch exercises" />);
    expect(screen.getByText("Failed to fetch exercises")).toBeInTheDocument();
  });

  it("renders empty conditional state when no exercises match", () => {
    render(<ExerciseList exercises={[]} />);
    expect(screen.getByText(/no exercises found/i)).toBeInTheDocument();
  });

  it("renders a list of exercise cards when exercises array is provided", () => {
    const mockExercises = [
      { id: "1", name: "Squat", category: "Strength" },
      { id: "2", name: "Deadlift", category: "Strength" },
    ];

    renderWithRouter(<ExerciseList exercises={mockExercises} />);

    expect(screen.getByText("Squat")).toBeInTheDocument();
    expect(screen.getByText("Deadlift")).toBeInTheDocument();
  });

  // --- ExerciseFilter Tests ---
  it("handles dropdown changes in ExerciseFilter", async () => {
    const user = userEvent.setup();
    const handleCategoryChange = vi.fn();
    const handleMuscleChange = vi.fn();
    const handleSearchChange = vi.fn();

    render(
      <ExerciseFilter
        search=""
        category="All"
        muscle="All"
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
        onMuscleChange={handleMuscleChange}
      />,
    );

    // Test Search Input
    const searchInput = screen.getByLabelText(/search/i);
    await user.type(searchInput, "Bench");
    expect(handleSearchChange).toHaveBeenCalled();

    // Test Category Select
    const categorySelect = screen.getByLabelText(/category/i);
    await user.selectOptions(categorySelect, "Strength");
    expect(handleCategoryChange).toHaveBeenCalledWith("Strength");

    // Test Muscle Select
    const muscleSelect = screen.getByLabelText(/muscle group/i);
    await user.selectOptions(muscleSelect, "Chest");
    expect(handleMuscleChange).toHaveBeenCalledWith("Chest");
  });
});
