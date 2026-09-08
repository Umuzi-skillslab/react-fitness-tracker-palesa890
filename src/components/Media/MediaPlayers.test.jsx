// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import VideoPlayer from "./VideoPlayer";
import AudioPlayer from "./AudioPlayer";

describe("Media Component Suite", () => {
  it("renders VideoPlayer with video tag and description", () => {
    render(
      <VideoPlayer
        src="demo.mp4"
        title="Demo Video"
        description="Demo description"
      />,
    );
    expect(screen.getByText("Demo Video")).toBeInTheDocument();
    expect(screen.getByText("Demo description")).toBeInTheDocument();
  });

  it("renders AudioPlayer with track title", () => {
    render(<AudioPlayer src="track.mp3" title="Workout Music" />);
    expect(screen.getByText("Workout Music")).toBeInTheDocument();
  });
});
