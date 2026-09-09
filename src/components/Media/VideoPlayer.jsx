import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import Button from "../UI/Button";

// Fallback audio track if none is provided
const DEFAULT_AUDIO_SRC =
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

export default function AudioPlayer({ title = "Workout Track", src }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Use provided src or fallback to sample track
  const audioSrc = src && src.trim() !== "" ? src : DEFAULT_AUDIO_SRC;

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div
      style={{
        padding: "1rem",
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
        backgroundColor: "#f8fafc",
        margin: "1rem 0",
      }}
    >
      <p style={{ fontWeight: "bold", margin: "0 0 0.5rem" }}>{title}</p>

      <audio
        ref={audioRef}
        controls
        style={{ width: "100%", marginBottom: "0.5rem" }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={audioSrc} type="audio/mpeg" />
        Your browser does not support HTML5 audio playback.
      </audio>

      <Button type="button" variant="secondary" onClick={togglePlay}>
        {isPlaying ? "Pause Track" : "Play Track"}
      </Button>
    </div>
  );
}

AudioPlayer.propTypes = {
  title: PropTypes.string,
  src: PropTypes.string,
};
