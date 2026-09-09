import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import AudioPlayer from "./AudioPlayer";

describe("AudioPlayer Component Suite", () => {
  beforeEach(() => {
    // Mock HTMLMediaElement prototype methods for play and pause
    window.HTMLMediaElement.prototype.play = vi.fn().mockImplementation(() => {
      return Promise.resolve();
    });
    window.HTMLMediaElement.prototype.pause = vi.fn();
  });

  // 1. Default title fallback
  it("renders with default title when no title prop is provided", () => {
    render(<AudioPlayer />);
    expect(screen.getByText("Workout Track")).toBeInTheDocument();
  });

  // 2. Custom title rendering
  it("renders custom title correctly when title prop is provided", () => {
    render(<AudioPlayer title="Cardio Motivation" />);
    expect(screen.getByText("Cardio Motivation")).toBeInTheDocument();
  });

  // 3. Default audio source fallback
  it("uses DEFAULT_AUDIO_SRC when no src prop is passed", () => {
    const { container } = render(<AudioPlayer />);
    const sourceEl = container.querySelector("source");
    expect(sourceEl).toHaveAttribute(
      "src",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    );
  });

  // 4. Custom audio source rendering
  it("uses provided custom src prop", () => {
    const customSrc = "https://example.com/custom-track.mp3";
    const { container } = render(<AudioPlayer src={customSrc} />);
    const sourceEl = container.querySelector("source");
    expect(sourceEl).toHaveAttribute("src", customSrc);
  });

  // 5. Empty or whitespace string src fallback
  it("falls back to DEFAULT_AUDIO_SRC when src prop is an empty string or whitespace", () => {
    const { container } = render(<AudioPlayer src="   " />);
    const sourceEl = container.querySelector("source");
    expect(sourceEl).toHaveAttribute(
      "src",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    );
  });

  // 6. Initial button label
  it("renders 'Play Track' button initially", () => {
    render(<AudioPlayer />);
    expect(
      screen.getByRole("button", { name: /play track/i }),
    ).toBeInTheDocument();
  });

  // 7. Toggle play button calls audio play() and updates button label
  it("calls play() and changes button label to 'Pause Track' on click", async () => {
    const user = userEvent.setup();
    render(<AudioPlayer />);

    const button = screen.getByRole("button", { name: /play track/i });
    await user.click(button);

    expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: /pause track/i }),
    ).toBeInTheDocument();
  });

  // 8. Toggle pause button calls audio pause() and restores button label
  it("calls pause() and changes button label back to 'Play Track' when clicked twice", async () => {
    const user = userEvent.setup();
    render(<AudioPlayer />);

    const button = screen.getByRole("button", { name: /play track/i });

    // Click to Play
    await user.click(button);
    expect(
      screen.getByRole("button", { name: /pause track/i }),
    ).toBeInTheDocument();

    // Click to Pause
    await user.click(button);
    expect(window.HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: /play track/i }),
    ).toBeInTheDocument();
  });

  // 9. Sync state on HTML5 native play event
  it("updates button state when native audio 'play' event fires", () => {
    const { container } = render(<AudioPlayer />);
    const audioElement = container.querySelector("audio");

    fireEvent.play(audioElement);
    expect(
      screen.getByRole("button", { name: /pause track/i }),
    ).toBeInTheDocument();
  });

  // 10. Sync state on HTML5 native ended event
  it("resets button state to 'Play Track' when native audio 'ended' event fires", async () => {
    const user = userEvent.setup();
    const { container } = render(<AudioPlayer />);
    const audioElement = container.querySelector("audio");

    // Play first
    await user.click(screen.getByRole("button", { name: /play track/i }));
    expect(
      screen.getByRole("button", { name: /pause track/i }),
    ).toBeInTheDocument();

    // Fire ended event
    fireEvent.ended(audioElement);
    expect(
      screen.getByRole("button", { name: /play track/i }),
    ).toBeInTheDocument();
  });
});
