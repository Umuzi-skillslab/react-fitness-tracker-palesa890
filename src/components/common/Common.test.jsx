import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Imports for components under test
import Footer from "./Footer";
import Header from "./Header";

// Mock CSS Modules to ensure class names are predictable in tests if needed
vi.mock("./common.module.css", () => ({
  default: {
    footer: "footer",
    headerBanner: "headerBanner",
    container: "container",
    title: "title",
    subtitle: "subtitle",
  },
}));

describe("Common Components Suite", () => {
  // --- 1. Footer Tests ---
  describe("Footer Component", () => {
    it("renders the footer HTML element", () => {
      render(<Footer />);
      const footerElement = screen.getByRole("contentinfo");
      expect(footerElement).toBeInTheDocument();
    });

    it("displays the correct copyright brand name", () => {
      render(<Footer />);
      expect(
        screen.getByText(/FitTrack Pro\. All rights reserved\./i),
      ).toBeInTheDocument();
    });

    it("dynamically displays the current year", () => {
      const currentYear = new Date().getFullYear();
      render(<Footer />);
      expect(
        screen.getByText(new RegExp(`© ${currentYear} FitTrack Pro`, "i")),
      ).toBeInTheDocument();
    });

    it("applies the expected CSS class to the footer container", () => {
      render(<Footer />);
      const footerElement = screen.getByRole("contentinfo");
      expect(footerElement).toHaveClass("footer");
    });

    it("renders correctly when system time changes", () => {
      // Advance time mock
      vi.useFakeTimers();
      vi.setSystemTime(new Date(2030, 0, 1));

      render(<Footer />);
      expect(screen.getByText(/© 2030 FitTrack Pro/i)).toBeInTheDocument();

      vi.useRealTimers();
    });
  });

  // --- 2. Header Tests ---
  describe("Header Component", () => {
    it("renders the header HTML banner element", () => {
      render(<Header />);
      const headerElement = screen.getByRole("banner");
      expect(headerElement).toBeInTheDocument();
    });

    it("renders the main app title in an h1 tag", () => {
      render(<Header />);
      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toHaveTextContent("FitTrack Pro");
    });

    it("renders the default subtitle when no custom subtitle prop is passed", () => {
      render(<Header />);
      expect(
        screen.getByText("Your Personal Fitness & Workout Companion"),
      ).toBeInTheDocument();
    });

    it("renders a custom subtitle when the subtitle prop is provided", () => {
      const customSubtitle = "Track Your Gains & Achieve Your Goals";
      render(<Header subtitle={customSubtitle} />);
      expect(screen.getByText(customSubtitle)).toBeInTheDocument();
    });

    it("applies the expected CSS module classes to header elements", () => {
      render(<Header />);
      const headerElement = screen.getByRole("banner");
      const titleElement = screen.getByRole("heading", { level: 1 });

      expect(headerElement).toHaveClass("headerBanner");
      expect(titleElement).toHaveClass("title");
    });
  });
});
