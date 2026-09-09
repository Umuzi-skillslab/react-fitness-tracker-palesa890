import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

// Imports for components under test
import LogEntry from "./LogEntry";
import ProgressChart from "./ProgressChart";
import WorkoutLog from "./WorkoutLog";

// Mock dependent UI components to isolate WorkoutLog components
vi.mock("../UI/Card", () => ({
  default: ({ title, children }) => (
    <div data-testid="card-wrapper">
      <h3 data-testid="card-title">{title}</h3>
      {children}
    </div>
  ),
}));

vi.mock("../UI/Button", () => ({
  default: ({ children, onClick, type = "button" }) => (
    <button type={type} onClick={onClick}>
      {children}
    </button>
  ),
}));

describe("Workout Log Components Suite", () => {
  const mockLogs = [
    {
      date: "2026-03-01T10:00:00.000Z",
      day: "Monday",
      exercises: [
        { name: "Bench Press", sets: 3, reps: 10, weight: 80 },
        { name: "Incline Fly", sets: 3, reps: 12, weight: 20 },
      ],
    },
    {
      date: "2026-03-03T10:00:00.000Z",
      day: "Wednesday",
      exercises: [{ name: "Squats", sets: 4, reps: 8, weight: 100 }],
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // --- 1. LogEntry Tests ---
  describe("LogEntry Component", () => {
    it("renders formatted day and date in card title", () => {
      render(<LogEntry log={mockLogs[0]} />);
      expect(screen.getByTestId("card-title")).toHaveTextContent("Monday - ");
    });

    it("renders exercises with sets, reps, and weight in table rows", () => {
      render(<LogEntry log={mockLogs[0]} />);

      expect(screen.getByText("Bench Press")).toBeInTheDocument();
      expect(screen.getByText("Incline Fly")).toBeInTheDocument();

      // Check for weight rendered in table
      expect(screen.getByText("80")).toBeInTheDocument();
      expect(screen.getByText("20")).toBeInTheDocument();
    });

    it("handles empty/missing log prop without crashing and shows 'No Date'", () => {
      render(<LogEntry log={{}} />);
      expect(screen.getByTestId("card-title")).toHaveTextContent("No Date");
    });
  });

  // --- 2. ProgressChart Tests ---
  describe("ProgressChart Component", () => {
    it("renders fallback message when logs array is empty or null", () => {
      render(<ProgressChart logs={[]} />);
      expect(
        screen.getByText(
          "Log workouts to visualize your volume progress graph.",
        ),
      ).toBeInTheDocument();
    });

    it("calculates and displays calculated volumes for each log entry", () => {
      render(<ProgressChart logs={mockLogs} />);

      // Log 1 volume: (3*10*80) + (3*12*20) = 2400 + 720 = 3120
      // Log 2 volume: (4*8*100) = 3200
      expect(screen.getByText("3120")).toBeInTheDocument();
      expect(screen.getByText("3200")).toBeInTheDocument();
      expect(screen.getByText("S1")).toBeInTheDocument();
      expect(screen.getByText("S2")).toBeInTheDocument();
    });

    it("uses default values (sets:3, reps:10, weight:10) when exercise properties are omitted", () => {
      const incompleteLog = [
        {
          exercises: [{ name: "Bodyweight Dips" }], // No sets/reps/weight provided
        },
      ];
      render(<ProgressChart logs={incompleteLog} />);

      // Default volume = 3 * 10 * 10 = 300
      expect(screen.getByText("300")).toBeInTheDocument();
    });
  });

  // --- 3. WorkoutLog Tests ---
  describe("WorkoutLog Component", () => {
    it("renders 'No completed workouts logged yet' message when logs array is empty", () => {
      render(<WorkoutLog logs={[]} onAddManualLog={vi.fn()} />);
      expect(
        screen.getByText("No completed workouts logged yet."),
      ).toBeInTheDocument();
    });

    it("renders history logs when logs prop is populated", () => {
      render(<WorkoutLog logs={mockLogs} onAddManualLog={vi.fn()} />);
      expect(screen.getByText("Bench Press")).toBeInTheDocument();
      expect(screen.getByText("Squats")).toBeInTheDocument();
    });

    it("toggles quick log entry form visibility when button is clicked", async () => {
      const user = userEvent.setup();
      render(<WorkoutLog logs={[]} onAddManualLog={vi.fn()} />);

      const toggleButton = screen.getByRole("button", {
        name: /\+ Quick Log Entry/i,
      });
      expect(screen.queryByLabelText(/Exercise Name/i)).not.toBeInTheDocument();

      await user.click(toggleButton);
      expect(screen.getByLabelText(/Exercise Name/i)).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /Cancel/i }),
      ).toBeInTheDocument();
    });

    it("submits new manual log entry via onAddManualLog callback", async () => {
      const user = userEvent.setup();
      const handleAddManualLog = vi.fn();

      render(<WorkoutLog logs={[]} onAddManualLog={handleAddManualLog} />);

      // Open form
      await user.click(
        screen.getByRole("button", { name: /\+ Quick Log Entry/i }),
      );

      // Fill out form
      await user.type(screen.getByLabelText(/Exercise Name/i), "Deadlift");
      await user.clear(screen.getByLabelText(/Weight \(kg\)/i));
      await user.type(screen.getByLabelText(/Weight \(kg\)/i), "140");

      // Submit form
      await user.click(screen.getByRole("button", { name: /Save Entry/i }));

      expect(handleAddManualLog).toHaveBeenCalledTimes(1);
      expect(handleAddManualLog).toHaveBeenCalledWith(
        expect.objectContaining({
          exercises: [
            {
              name: "Deadlift",
              sets: 3,
              reps: 10,
              weight: 140,
            },
          ],
        }),
      );
    });
  });
});
