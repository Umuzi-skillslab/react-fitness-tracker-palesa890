import React from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import Card from "../components/UI/Card";

export default function Home({ workoutCount = 0 }) {
  const navigate = useNavigate();
  const safeCount = typeof workoutCount === "number" ? workoutCount : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
          color: "#fff",
          padding: "clamp(1.5rem, 5vw, 3rem) 1.25rem",
          borderRadius: "12px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(1.6rem, 5vw, 2.5rem)",
            margin: "0 0 0.75rem 0",
          }}
        >
          Transform Your Fitness Journey
        </h1>
        <p
          style={{
            fontSize: "clamp(0.95rem, 2.5vw, 1.15rem)",
            maxWidth: "600px",
            margin: "0 auto 1.5rem auto",
            opacity: 0.9,
          }}
        >
          Explore exercise libraries, design weekly routines, and log workouts
          seamlessly.
        </p>

        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Button variant="secondary" onClick={() => navigate("/exercises")}>
            Browse Exercises
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/planner")}
            style={{ color: "#fff", borderColor: "#fff" }}
          >
            Open Planner
          </Button>
        </div>
      </section>

      {/* Overview Cards */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: "1.25rem",
        }}
      >
        <Card title="Exercise Catalog">
          <p style={{ fontSize: "0.95rem" }}>
            Discover dozens of exercises with instructions and muscle targets.
          </p>
          <Button variant="primary" onClick={() => navigate("/exercises")}>
            Explore
          </Button>
        </Card>

        <Card title="Weekly Planner">
          <p style={{ fontSize: "0.95rem" }}>
            Organize target exercises across a structured 7-day training split.
          </p>
          <Button variant="primary" onClick={() => navigate("/planner")}>
            Plan Routines
          </Button>
        </Card>

        <Card title="Workout History" highlighted={safeCount > 0}>
          <p style={{ fontSize: "0.95rem" }}>
            You have logged <strong>{safeCount}</strong> workouts so far.
          </p>
          <Button variant="primary" onClick={() => navigate("/history")}>
            View Log
          </Button>
        </Card>
      </section>
    </div>
  );
}

Home.propTypes = {
  workoutCount: PropTypes.number,
};
