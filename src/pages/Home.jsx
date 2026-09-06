import React from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import Card from "../components/UI/Card";

export default function Home({ workoutCount = 0 }) {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <section
        style={{
          background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
          color: "#fff",
          padding: "3rem 2rem",
          borderRadius: "12px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", margin: "0 0 1rem 0" }}>
          Transform Your Fitness Journey
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            maxWidth: "600px",
            margin: "0 auto 2rem auto",
            opacity: 0.9,
          }}
        >
          Explore exercise libraries, design weekly routines, and log workouts
          seamlessly.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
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

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        <Card title="Exercise Catalog">
          <p>
            Discover dozens of exercises with instructions, form videos, and
            focus audio.
          </p>
          <Button variant="primary" onClick={() => navigate("/exercises")}>
            Explore
          </Button>
        </Card>

        <Card title="Weekly Planner">
          <p>Organize target exercises across a 7-day training split.</p>
          <Button variant="primary" onClick={() => navigate("/planner")}>
            Plan Routines
          </Button>
        </Card>

        <Card title="Workout History" highlighted={workoutCount > 0}>
          <p>
            You have logged <strong>{workoutCount}</strong> workouts so far.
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
