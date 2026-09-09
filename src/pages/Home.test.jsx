import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Home from "./Home";

// Mock react-router-dom navigate hook
const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Home Component Suite", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // 1. Core rendering check
  it("renders the hero heading correctly", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        name: /transform your fitness journey/i,
      }),
    ).toBeInTheDocument();
  });

  // 2. Subtitle text check
  it("renders the hero subtitle description", () => {
    render(<Home />);
    expect(
      screen.getByText(
        /explore exercise libraries, design weekly routines, and log workouts/i,
      ),
    ).toBeInTheDocument();
  });

  // 3. Render all 3 overview cards
  it("renders all three main feature cards", () => {
    render(<Home />);
    expect(screen.getByText("Exercise Catalog")).toBeInTheDocument();
    expect(screen.getByText("Weekly Planner")).toBeInTheDocument();
    expect(screen.getByText("Workout History")).toBeInTheDocument();
  });

  // 4. Test Navigation: Hero "Browse Exercises"
  it("navigates to /exercises when clicking Hero Browse Exercises button", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const heroBrowseBtn = screen.getByRole("button", {
      name: /browse exercises/i,
    });
    await user.click(heroBrowseBtn);

    expect(mockNavigate).toHaveBeenCalledWith("/exercises");
  });

  // 5. Test Navigation: Hero "Open Planner"
  it("navigates to /planner when clicking Hero Open Planner button", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const heroPlannerBtn = screen.getByRole("button", {
      name: /open planner/i,
    });
    await user.click(heroPlannerBtn);

    expect(mockNavigate).toHaveBeenCalledWith("/planner");
  });

  // 6. Test Navigation: Card "Explore"
  it("navigates to /exercises when clicking Card Explore button", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const cardExploreBtn = screen.getByRole("button", { name: /explore/i });
    await user.click(cardExploreBtn);

    expect(mockNavigate).toHaveBeenCalledWith("/exercises");
  });

  // 7. Test Navigation: Card "Plan Routines"
  it("navigates to /planner when clicking Card Plan Routines button", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const cardPlanBtn = screen.getByRole("button", { name: /plan routines/i });
    await user.click(cardPlanBtn);

    expect(mockNavigate).toHaveBeenCalledWith("/planner");
  });

  // 8. Test Navigation: Card "View Log"
  it("navigates to /history when clicking View Log button", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const viewLogBtn = screen.getByRole("button", { name: /view log/i });
    await user.click(viewLogBtn);

    expect(mockNavigate).toHaveBeenCalledWith("/history");
  });

  // 9. Dynamic prop handling
  it("displays the correct workoutCount in the history card", () => {
    render(<Home workoutCount={5} />);
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText(/you have logged/i)).toBeInTheDocument();
  });

  // 10. Default & invalid prop fallback safety
  it("falls back gracefully to 0 when workoutCount is not a number", () => {
    render(<Home workoutCount="invalid" />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
