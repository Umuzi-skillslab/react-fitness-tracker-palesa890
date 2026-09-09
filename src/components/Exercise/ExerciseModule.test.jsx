import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

// Imports for components under test
import ExerciseCard from "./ExerciseCard";
import ExerciseDetail from "./ExerciseDetail";
import ExerciseFilter from "./ExerciseFilter";
import ExerciseList from "./ExerciseList";

// Mock dependent UI & Media components to isolate Exercise components
vi.mock("../UI/Badge", () => ({
  default: ({ label, type }) => (
    <span data-testid={`badge-${type}`}>{label}</span>
  ),
}));

vi.mock("../UI/Button", () => ({
  default: ({ children, onClick, type = "button" }) => (
    <button type={type} onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock("../Media/VideoPlayer", () => ({
  default: ({ title }) => <div data-testid="video-player">{title}</div>,
}));

vi.mock("../Media/AudioPlayer", () => ({
  default: ({ trackTitle }) => (
    <div data-testid="audio-player">{trackTitle}</div>
  ),
}));

describe("Exercise Folder Components Suite", () => {
  const mockExercise = {
    id: "ex-1",
    name: "Barbell Bench Press",
    category: "Strength",
    targetMuscle: "Chest",
    difficulty: "Intermediate",
    description: "A classic compound exercise for upper body power.",
    instructions: [
      "Lie flat on the bench.",
      "Lower bar to chest.",
      "Press back up.",
    ],
    videoUrl: "https://example.com/demo.mp4",
    audioUrl: "https://example.com/audio.mp3",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  // --- 1. ExerciseCard Tests ---
  it("renders exercise name and badge details on ExerciseCard", () => {
    render(
      <ExerciseCard
        exercise={mockExercise}
        onSelect={vi.fn()}
        onAddToPlan={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Barbell Bench Press" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("badge-category")).toHaveTextContent("Strength");
    expect(screen.getByTestId("badge-muscle")).toHaveTextContent("Chest");
    expect(screen.getByTestId("badge-difficulty")).toHaveTextContent(
      "Intermediate",
    );
  });

  it("triggers onSelect and onAddToPlan callbacks on ExerciseCard button clicks", async () => {
    const user = userEvent.setup();
    const handleSelect = vi.fn();
    const handleAddToPlan = vi.fn();

    render(
      <ExerciseCard
        exercise={mockExercise}
        onSelect={handleSelect}
        onAddToPlan={handleAddToPlan}
      />,
    );

    await user.click(screen.getByRole("button", { name: /view form/i }));
    expect(handleSelect).toHaveBeenCalledWith("ex-1");

    await user.click(screen.getByRole("button", { name: /\+ add/i }));
    expect(handleAddToPlan).toHaveBeenCalledWith(mockExercise);
  });

  // --- 2. ExerciseDetail Tests ---
  it("renders fallback message on ExerciseDetail when exercise is null or undefined", () => {
    render(
      <ExerciseDetail exercise={null} onBack={vi.fn()} onAddToPlan={vi.fn()} />,
    );

    expect(screen.getByText("No exercise data found.")).toBeInTheDocument();
  });

  it("renders instructions, video, and audio players on ExerciseDetail", () => {
    render(
      <ExerciseDetail
        exercise={mockExercise}
        onBack={vi.fn()}
        onAddToPlan={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Barbell Bench Press" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("A classic compound exercise for upper body power."),
    ).toBeInTheDocument();
    expect(screen.getByText("Lie flat on the bench.")).toBeInTheDocument();
    expect(screen.getByTestId("video-player")).toHaveTextContent(
      "Barbell Bench Press Demo",
    );
    expect(screen.getByTestId("audio-player")).toHaveTextContent(
      "Motivational Focus Track",
    );
  });

  it("submits selected day and exercise on ExerciseDetail form submit", async () => {
    const user = userEvent.setup();
    const handleAddToPlan = vi.fn();

    render(
      <ExerciseDetail
        exercise={mockExercise}
        onBack={vi.fn()}
        onAddToPlan={handleAddToPlan}
      />,
    );

    // Change day dropdown to Wednesday
    const daySelect = screen.getByRole("combobox", {
      name: /schedule for day:/i,
    });
    await user.selectOptions(daySelect, "Wednesday");

    // Submit form
    await user.click(screen.getByRole("button", { name: /add to planner/i }));

    expect(handleAddToPlan).toHaveBeenCalledWith("Wednesday", mockExercise);
    expect(window.alert).toHaveBeenCalledWith(
      "Added Barbell Bench Press to Wednesday!",
    );
  });

  it("triggers onBack when 'Back to Catalog' button is clicked on ExerciseDetail", async () => {
    const user = userEvent.setup();
    const handleBack = vi.fn();

    render(
      <ExerciseDetail
        exercise={mockExercise}
        onBack={handleBack}
        onAddToPlan={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: /back to catalog/i }));
    expect(handleBack).toHaveBeenCalledTimes(1);
  });

  // --- 3. ExerciseFilter Tests ---
  it("renders inputs and selects with proper options in ExerciseFilter", () => {
    render(
      <ExerciseFilter
        search=""
        category="All"
        muscle="All"
        onSearchChange={vi.fn()}
        onCategoryChange={vi.fn()}
        onMuscleChange={vi.fn()}
      />,
    );

    expect(
      screen.getByPlaceholderText("Search by exercise name..."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /category:/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /muscle group:/i }),
    ).toBeInTheDocument();
  });

  it("triggers search, category, and muscle change handlers on ExerciseFilter input events", async () => {
    const user = userEvent.setup();
    const handleSearchChange = vi.fn();
    const handleCategoryChange = vi.fn();
    const handleMuscleChange = vi.fn();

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

    const searchInput = screen.getByPlaceholderText(
      "Search by exercise name...",
    );
    await user.type(searchInput, "Squat");
    expect(handleSearchChange).toHaveBeenCalled();

    const categorySelect = screen.getByRole("combobox", { name: /category:/i });
    await user.selectOptions(categorySelect, "Cardio");
    expect(handleCategoryChange).toHaveBeenCalledWith("Cardio");

    const muscleSelect = screen.getByRole("combobox", {
      name: /muscle group:/i,
    });
    await user.selectOptions(muscleSelect, "Legs");
    expect(handleMuscleChange).toHaveBeenCalledWith("Legs");
  });

  // --- 4. ExerciseList Tests ---
  it("renders empty state message on ExerciseList when exercises array is empty", () => {
    render(
      <ExerciseList
        exercises={[]}
        onSelectExercise={vi.fn()}
        onAddToPlan={vi.fn()}
      />,
    );

    expect(
      screen.getByText("No exercises found matching your filter criteria."),
    ).toBeInTheDocument();
  });

  it("renders list of exercise cards when exercises array has items", () => {
    const mockList = [
      mockExercise,
      {
        id: "ex-2",
        name: "Push Up",
        category: "Calisthenics",
        targetMuscle: "Chest",
        difficulty: "Beginner",
      },
    ];

    render(
      <ExerciseList
        exercises={mockList}
        onSelectExercise={vi.fn()}
        onAddToPlan={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Barbell Bench Press" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Push Up" }),
    ).toBeInTheDocument();
  });
});
