import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

// Imports for Pages under test
import ExercisesPage from "./ExercisesPage";
import HistoryPage from "./HistoryPage";
import ProgressPage from "./ProgressPage";
import NotFound from "./NotFound";
import WorkoutPlannerPage from "./WorkoutPlannerPage";

// Mock dependent components to isolate page-level functionality
vi.mock("../components/UI/SearchBar", () => ({
  default: ({ value, onChange, placeholder }) => (
    <input
      aria-label="search-input"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

vi.mock("../components/Exercise/ExerciseFilter", () => ({
  default: ({ onCategoryChange, onMuscleChange }) => (
    <div>
      <button onClick={() => onCategoryChange("Strength")}>
        Filter Strength
      </button>
      <button onClick={() => onMuscleChange("Chest")}>Filter Chest</button>
    </div>
  ),
}));

vi.mock("../components/Exercise/ExerciseList", () => ({
  default: ({ exercises, onSelectExercise, onAddToPlan }) => (
    <div>
      <p>Total Filtered: {exercises.length}</p>
      {exercises.map((ex) => (
        <div key={ex.id}>
          <span>{ex.name}</span>
          <button onClick={() => onSelectExercise(ex.id)}>View Details</button>
          <button onClick={() => onAddToPlan(ex)}>Add to Plan</button>
        </div>
      ))}
    </div>
  ),
}));

vi.mock("../components/Exercise/ExerciseDetail", () => ({
  default: ({ exercise, onBack, onAddToPlan }) => (
    <div>
      <h3>Detail for {exercise.name}</h3>
      <button onClick={onBack}>Back to List</button>
      <button onClick={() => onAddToPlan("Tuesday", exercise)}>
        Add Detail Exercise
      </button>
    </div>
  ),
}));

vi.mock("../components/WorkoutLog/WorkoutLog", () => ({
  default: ({ logs, onAddManualLog }) => (
    <div>
      <p>Log Count: {logs.length}</p>
      <button
        onClick={() =>
          onAddManualLog({ date: "2026-09-09", day: "Monday", exercises: [] })
        }
      >
        Add Manual Log
      </button>
    </div>
  ),
}));

vi.mock("../components/WorkoutLog/ProgressChart", () => ({
  default: () => (
    <div data-testid="progress-chart">Progress Chart Component</div>
  ),
}));

vi.mock("../components/WorkoutPlanner/WorkoutPlanner", () => ({
  default: ({ plannerData, onRemoveExercise, onLogDay }) => (
    <div>
      <span>Planner Days Count: {Object.keys(plannerData).length}</span>
      <button onClick={() => onRemoveExercise("Monday", "ex1")}>
        Remove Ex
      </button>
      <button
        onClick={() =>
          onLogDay("Monday", [{ id: "ex1", sets: 3, reps: 10, weight: 50 }])
        }
      >
        Trigger Log Day
      </button>
      <button onClick={() => onLogDay("Tuesday", [])}>
        Trigger Log Empty Day
      </button>
    </div>
  ),
}));

// Mock react-router-dom for NotFound component
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Pages Folder Component Suite", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  // --- 1. ExercisesPage Tests ---
  it("renders ExercisesPage library header and search bar", () => {
    render(<ExercisesPage onAddToPlan={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: /browse exercise library/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/search exercises by name\.\.\./i),
    ).toBeInTheDocument();
  });

  it("updates search input term when typed into search bar", async () => {
    const user = userEvent.setup();
    render(<ExercisesPage onAddToPlan={vi.fn()} />);

    const searchInput = screen.getByRole("textbox", { name: "search-input" });
    await user.type(searchInput, "Pushup");

    expect(searchInput).toHaveValue("Pushup");
  });

  it("switches to ExerciseDetail view when an exercise is selected and back", async () => {
    const user = userEvent.setup();
    render(<ExercisesPage onAddToPlan={vi.fn()} />);

    const selectButtons = screen.getAllByRole("button", {
      name: /view details/i,
    });
    await user.click(selectButtons[0]);

    expect(screen.getByText(/detail for/i)).toBeInTheDocument();

    const backButton = screen.getByRole("button", { name: /back to list/i });
    await user.click(backButton);

    expect(
      screen.getByRole("heading", { name: /browse exercise library/i }),
    ).toBeInTheDocument();
  });

  it("triggers onAddToPlan with default day 'Monday' when adding from ExerciseList", async () => {
    const user = userEvent.setup();
    const handleAddToPlan = vi.fn();
    render(<ExercisesPage onAddToPlan={handleAddToPlan} />);

    const addButtons = screen.getAllByRole("button", { name: /add to plan/i });
    await user.click(addButtons[0]);

    expect(handleAddToPlan).toHaveBeenCalledTimes(1);
    expect(handleAddToPlan).toHaveBeenCalledWith("Monday", expect.any(Object));
  });

  // --- 2. HistoryPage Tests ---
  it("renders HistoryPage and propagates props to WorkoutLog", async () => {
    const user = userEvent.setup();
    const handleAddManualLog = vi.fn();
    const mockLogs = [{ id: "1", date: "2026-09-09", exercises: [] }];

    render(<HistoryPage logs={mockLogs} onAddManualLog={handleAddManualLog} />);

    expect(screen.getByText("Log Count: 1")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /add manual log/i }));
    expect(handleAddManualLog).toHaveBeenCalledTimes(1);
  });

  // --- 3. ProgressPage Tests ---
  it("calculates total sessions and cumulative volume accurately on ProgressPage", () => {
    const mockLogs = [
      {
        exercises: [
          { sets: 3, reps: 10, weight: 20 }, // 3 * 10 * 20 = 600
          { sets: 4, reps: 8, weight: 25 }, // 4 * 8 * 25 = 800
        ],
      },
      {
        exercises: [
          { sets: 2, reps: 10, weight: 15 }, // 2 * 10 * 15 = 300
        ],
      },
    ];

    render(<ProgressPage logs={mockLogs} />);

    expect(
      screen.getByRole("heading", { name: /fitness analytics & progress/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument(); // 2 completed sessions
    expect(screen.getByText("1700")).toBeInTheDocument(); // 600 + 800 + 300 = 1700 kg volume
    expect(screen.getByTestId("progress-chart")).toBeInTheDocument();
  });

  // --- 4. NotFound Page Tests ---
  it("renders 404 header and navigates home on button click", async () => {
    const user = userEvent.setup();
    render(<NotFound />);

    expect(screen.getByText("404")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /page not found/i }),
    ).toBeInTheDocument();

    const returnBtn = screen.getByRole("button", {
      name: /return to safety/i,
    });
    await user.click(returnBtn);

    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  // --- 5. WorkoutPlannerPage Tests ---
  it("logs workout, triggers alert, and passes log entry when exercises are present", async () => {
    const user = userEvent.setup();
    const handleLogWorkout = vi.fn();
    const mockPlannerData = { Monday: [] };

    render(
      <WorkoutPlannerPage
        plannerData={mockPlannerData}
        onLogWorkout={handleLogWorkout}
        onRemoveExercise={vi.fn()}
      />,
    );

    const logDayBtn = screen.getByRole("button", { name: /trigger log day/i });
    await user.click(logDayBtn);

    expect(handleLogWorkout).toHaveBeenCalledTimes(1);
    expect(handleLogWorkout).toHaveBeenCalledWith(
      expect.objectContaining({
        day: "Monday",
        exercises: expect.any(Array),
      }),
    );
    expect(window.alert).toHaveBeenCalledWith(
      "Logged 1 exercises from Monday to history!",
    );
  });

  it("does not log workout or alert when attempting to log an empty day", async () => {
    const user = userEvent.setup();
    const handleLogWorkout = vi.fn();

    render(
      <WorkoutPlannerPage
        plannerData={{ Tuesday: [] }}
        onLogWorkout={handleLogWorkout}
        onRemoveExercise={vi.fn()}
      />,
    );

    const logEmptyDayBtn = screen.getByRole("button", {
      name: /trigger log empty day/i,
    });
    await user.click(logEmptyDayBtn);

    expect(handleLogWorkout).not.toHaveBeenCalled();
    expect(window.alert).not.toHaveBeenCalled();
  });
});
