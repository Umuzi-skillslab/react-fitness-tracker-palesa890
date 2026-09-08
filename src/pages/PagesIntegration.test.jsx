// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

import ExercisesPage from "./ExercisesPage";
import HistoryPage from "./HistoryPage";
import NotFound from "./NotFound";

const renderWithRouter = (ui) => render(<BrowserRouter>{ui}</BrowserRouter>);

describe("Page Integration Suite", () => {
  it("renders ExercisesPage component without crashing", () => {
    renderWithRouter(<ExercisesPage />);
    expect(document.body).toBeDefined();
  });

  it("renders HistoryPage component", () => {
    renderWithRouter(<HistoryPage />);
    expect(document.body).toBeDefined();
  });

  it("renders NotFound page header", () => {
    renderWithRouter(<NotFound />);
    expect(screen.getByText(/404/i)).toBeInTheDocument();
  });
});
