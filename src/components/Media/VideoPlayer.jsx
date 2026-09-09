import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import Button from "../UI/Button";

export default function VideoPlayer({
  videoUrl,
  title = "Demonstration Video",
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div style={{ margin: "1rem 0" }}>
      <h4 style={{ marginBottom: "0.5rem" }}>{title}</h4>
      <video
        ref={videoRef}
        width="100%"
        controls
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        style={{ borderRadius: "8px", backgroundColor: "#000000" }}
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support HTML5 video playback.
      </video>
      <div style={{ marginTop: "0.5rem" }}>
        <Button variant={isPlaying ? "danger" : "primary"} onClick={togglePlay}>
          {isPlaying ? "Pause Video" : "Play Video"}
        </Button>
      </div>
    </div>
  );
}

VideoPlayer.propTypes = {
  videoUrl: PropTypes.string.isRequired,
  title: PropTypes.string,
};
