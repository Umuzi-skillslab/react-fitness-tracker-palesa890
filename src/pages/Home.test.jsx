import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Home from "./Home";

const renderHome = (props = {}) => {
  return render(
    <BrowserRouter>
      <Home {...props} />
    </BrowserRouter>,
  );
};

describe("Home Page", () => {
  it("renders call-to-action hero section and title", () => {
    renderHome();
    expect(
      screen.getByText(/Transform Your Fitness Journey/i),
    ).toBeInTheDocument();
  });

  it("displays accurate total logged workouts count", () => {
    renderHome({ workoutCount: 5 });
    expect(screen.getByText("5")).toBeInTheDocument();
  });
});
