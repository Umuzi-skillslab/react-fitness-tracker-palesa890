import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import App from "./App";

// Mock sub-pages and layout components to isolate App-level testing
vi.mock("./components/common/Header", () => ({
  default: ({ subtitle }) => <header>Header: {subtitle}</header>,
}));

vi.mock("./components/common/Footer", () => ({
  default: () => <footer>Footer Content</footer>,
}));

vi.mock("./pages/Home", () => ({
  default: ({ workoutCount }) => (
    <div>Home Page - Logged Workouts: {workoutCount}</div>
  ),
}));

vi.mock("./pages/ExercisesPage", () => ({
  default: ({ onAddToPlan }) => (
    <div>
      Exercises Page
      <button
        onClick={() => onAddToPlan("Monday", { id: "ex1", name: "Push Up" })}
      >
        Add Push Up to Monday
      </button>
    </div>
  ),
}));

vi.mock("./pages/WorkoutPlannerPage", () => ({
  default: ({ plannerData, onLogWorkout, onRemoveExercise }) => (
    <div>
      Workout Planner Page
      <div data-testid="monday-count">
        {plannerData.Monday ? plannerData.Monday.length : 0}
      </div>
      <button onClick={() => onRemoveExercise("Monday", "ex1")}>
        Remove Push Up
      </button>
      <button
        onClick={() =>
          onLogWorkout({ id: "log1", date: "2026-09-09", day: "Wednesday" })
        }
      >
        Log Workout
      </button>
    </div>
  ),
}));

vi.mock("./pages/HistoryPage", () => ({
  default: ({ logs }) => <div>History Page - Total Logs: {logs.length}</div>,
}));

vi.mock("./pages/ProgressPage", () => ({
  default: ({ logs }) => <div>Progress Page - Log Count: {logs.length}</div>,
}));

vi.mock("./pages/NotFound", () => ({
  default: () => <div>404 Page Not Found</div>,
}));

describe("App Integration Suite", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, "", "/");
  });

  // 1. Initial Render Check
  it("renders Header, Navbar links, Home page, and Footer on initial load", () => {
    render(<App />);

    expect(
      screen.getByText(/your personal fitness & workout companion/i),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^home$/i })).toBeInTheDocument();
    expect(
      screen.getByText(/home page - logged workouts: 0/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/footer content/i)).toBeInTheDocument();
  });

  // 2. Navigation to Exercises
  it("navigates to Exercises Page when clicking the Exercises link", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("link", { name: /exercises/i }));
    expect(screen.getByText("Exercises Page")).toBeInTheDocument();
  });

  // 3. Navigation to Planner
  it("navigates to Planner Page when clicking the Planner link", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("link", { name: /planner/i }));
    expect(screen.getByText("Workout Planner Page")).toBeInTheDocument();
  });

  // 4. Navigation to History
  it("navigates to History Page when clicking the History link", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("link", { name: /history/i }));
    expect(
      screen.getByText(/history page - total logs: 0/i),
    ).toBeInTheDocument();
  });

  // 5. Navigation to Progress
  it("navigates to Progress Page when clicking the Progress link", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("link", { name: /progress/i }));
    expect(
      screen.getByText(/progress page - log count: 0/i),
    ).toBeInTheDocument();
  });

  // 6. Navigation to 404 Not Found Page
  it("renders 404 NotFound page for invalid route paths", () => {
    window.history.pushState({}, "", "/some-invalid-route");
    render(<App />);

    expect(screen.getByText("404 Page Not Found")).toBeInTheDocument();
  });

  // 7. Adding Exercise to Plan and persisting to localStorage
  it("allows adding an exercise to the planner and saves it to localStorage", async () => {
    const user = userEvent.setup();
    render(<App />);

    // Go to Exercises page and click add
    await user.click(screen.getByRole("link", { name: /exercises/i }));
    await user.click(screen.getByText("Add Push Up to Monday"));

    // Check planner page
    await user.click(screen.getByRole("link", { name: /planner/i }));
    expect(screen.getByTestId("monday-count")).toHaveTextContent("1");

    // Check localStorage
    const savedPlanner = JSON.parse(localStorage.getItem("fitTrack_planner"));
    expect(savedPlanner.Monday).toHaveLength(1);
    expect(savedPlanner.Monday[0].name).toBe("Push Up");
  });

  // 8. Prevents duplicate exercise entry on the same day
  it("prevents adding duplicate exercises to the same day in planner", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("link", { name: /exercises/i }));
    const addBtn = screen.getByText("Add Push Up to Monday");

    // Click twice
    await user.click(addBtn);
    await user.click(addBtn);

    await user.click(screen.getByRole("link", { name: /planner/i }));
    expect(screen.getByTestId("monday-count")).toHaveTextContent("1");
  });

  // 9. Removing Exercise from Plan
  it("allows removing an exercise from the planner", async () => {
    const user = userEvent.setup();
    render(<App />);

    // Add exercise first
    await user.click(screen.getByRole("link", { name: /exercises/i }));
    await user.click(screen.getByText("Add Push Up to Monday"));

    // Navigate to planner and remove
    await user.click(screen.getByRole("link", { name: /planner/i }));
    expect(screen.getByTestId("monday-count")).toHaveTextContent("1");

    await user.click(screen.getByText("Remove Push Up"));
    expect(screen.getByTestId("monday-count")).toHaveTextContent("0");
  });

  // 10. Logging a Workout and persisting to localStorage
  it("logs a workout, updates history/home counts, and saves to localStorage", async () => {
    const user = userEvent.setup();
    render(<App />);

    // Go to Planner and trigger log workout
    await user.click(screen.getByRole("link", { name: /planner/i }));
    await user.click(screen.getByText("Log Workout"));

    // Check updated workout count on Home page
    await user.click(screen.getByRole("link", { name: /home/i }));
    expect(
      screen.getByText(/home page - logged workouts: 1/i),
    ).toBeInTheDocument();

    // Check localStorage
    const savedLogs = JSON.parse(localStorage.getItem("fitTrack_logs"));
    expect(savedLogs).toHaveLength(1);
    expect(savedLogs[0].day).toBe("Wednesday");
  });
});
