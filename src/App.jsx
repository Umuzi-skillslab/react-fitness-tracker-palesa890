import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Common Components
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";

// Pages
import Home from "./pages/Home";
import ExercisesPage from "./pages/ExercisesPage";
import WorkoutPlannerPage from "./pages/WorkoutPlannerPage";
import HistoryPage from "./pages/HistoryPage";
import ProgressPage from "./pages/ProgressPage";
import NotFound from "./pages/NotFound";

import "./App.css";

const INITIAL_PLANNER = {
  Monday: [],
  Tuesday: [],
  Wednesday: [],
  Thursday: [],
  Friday: [],
  Saturday: [],
  Sunday: [],
};

export default function App() {
  const [plannerData, setPlannerData] = useState(() => {
    const saved = localStorage.getItem("fitTrack_planner");
    return saved ? JSON.parse(saved) : INITIAL_PLANNER;
  });

  const [workoutLogs, setWorkoutLogs] = useState(() => {
    const saved = localStorage.getItem("fitTrack_logs");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("fitTrack_planner", JSON.stringify(plannerData));
  }, [plannerData]);

  useEffect(() => {
    localStorage.setItem("fitTrack_logs", JSON.stringify(workoutLogs));
  }, [workoutLogs]);

  // Actions
  const handleAddToPlan = (day, exercise) => {
    setPlannerData((prev) => {
      const currentDay = prev[day] || [];
      if (currentDay.some((item) => item.id === exercise.id)) return prev;
      return { ...prev, [day]: [...currentDay, exercise] };
    });
  };

  const handleRemoveFromPlan = (day, exerciseId) => {
    setPlannerData((prev) => ({
      ...prev,
      [day]: prev[day].filter((item) => item.id !== exerciseId),
    }));
  };

  const handleLogWorkout = (logEntry) => {
    setWorkoutLogs((prev) => [logEntry, ...prev]);
  };

  return (
    <Router>
      <div className="app-container">
        <Header subtitle="Your Personal Fitness & Workout Companion" />

        <nav className="nav-bar">
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/exercises">Exercises</Link>
            <Link to="/planner">Planner</Link>
            <Link to="/history">History</Link>
            <Link to="/progress">Progress</Link>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Home workoutCount={workoutLogs.length} />}
            />
            <Route
              path="/exercises"
              element={<ExercisesPage onAddToPlan={handleAddToPlan} />}
            />
            <Route
              path="/planner"
              element={
                <WorkoutPlannerPage
                  plannerData={plannerData}
                  onLogWorkout={handleLogWorkout}
                  onRemoveExercise={handleRemoveFromPlan}
                />
              }
            />
            <Route
              path="/history"
              element={
                <HistoryPage
                  logs={workoutLogs}
                  onAddManualLog={handleLogWorkout}
                />
              }
            />
            <Route
              path="/progress"
              element={<ProgressPage logs={workoutLogs} />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
