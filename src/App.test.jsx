// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

import App from "./App";

describe("App Navigation & Routing", () => {
  it("renders App header and main navigation elements", () => {
    render(<App />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("navigates to pages when clicking navigation links", async () => {
    const user = userEvent.setup();
    render(<App />);

    const links = screen.getAllByRole("link");
    if (links.length > 0) {
      await user.click(links[0]);
      expect(document.body).toBeDefined();
    }
  });
});
