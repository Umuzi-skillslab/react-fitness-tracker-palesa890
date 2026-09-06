import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import Button from "../UI/Button";

export default function AudioPlayer({
  audioUrl,
  trackTitle = "Workout Focus Track",
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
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
      <p style={{ fontWeight: "bold", margin: "0 0 0.5rem 0" }}>{trackTitle}</p>
      <audio
        ref={audioRef}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={audioUrl} type="audio/mpeg" />
        Your browser does not support HTML5 audio playback.
      </audio>
      <Button variant="secondary" onClick={togglePlay}>
        {isPlaying ? "Pause Track" : "Play Track"}
      </Button>
    </div>
  );
}

AudioPlayer.propTypes = {
  audioUrl: PropTypes.string.isRequired,
  trackTitle: PropTypes.string,
};
