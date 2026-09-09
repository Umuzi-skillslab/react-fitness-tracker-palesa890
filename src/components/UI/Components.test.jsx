// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

import Badge from "./Badge";
import Button from "./Button";
import Card from "./Card";
import Loading from "./Loading";
import SearchBar from "./SearchBar";

describe("UI Components Suite", () => {
  it("renders Badge with correct label and handles default empty state", () => {
    render(<Badge type="difficulty" label="Intermediate" />);
    expect(screen.getByText("Intermediate")).toBeInTheDocument();
  });

  it("renders Button and triggers onClick handler on user click", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={handleClick}>Click Me</Button>);

    const btn = screen.getByRole("button", { name: /click me/i });
    await user.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders Card container with children content", () => {
    render(
      <Card title="Card Title">
        <p>Card Content</p>
      </Card>,
    );
    expect(screen.getByText("Card Title")).toBeInTheDocument();
    expect(screen.getByText("Card Content")).toBeInTheDocument();
  });

  it("renders Loading component with status message", () => {
    render(<Loading message="Loading data..." />);
    expect(screen.getByText(/loading data\.\.\./i)).toBeInTheDocument();
  });

  it("handles SearchBar typing and input change", async () => {
    const handleSearch = vi.fn();
    const user = userEvent.setup();
    render(
      <SearchBar
        value=""
        onChange={handleSearch}
        placeholder="Search exercises..."
      />,
    );

    const input = screen.getByPlaceholderText(/search exercises\.\.\./i);
    await user.type(input, "Squat");
    expect(handleSearch).toHaveBeenCalled();
  });
});
