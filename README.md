# Fitness Tracker App

A modern, responsive web application built with React that helps users discover exercises, customize weekly workout routines, track completed sessions, and monitor physical progress over time.

---

## Project Overview

The Fitness Tracker App is designed to provide a seamless workout planning and tracking experience. Users can search and filter through a comprehensive library of exercises, watch instructional media, curate a personalized weekly workout schedule, log completed sets and reps, and visualize their overall fitness consistency over time.

---

## Features List

* **Exercise Library & Discovery:** Search, filter by body part/muscle group, and view detailed exercise instructions.
* **Instructional Media:** Embedded audio tracks and video demonstrations for exercise technique guidance.
* **Interactive Workout Planner:** Assign exercises to specific days of the week.
* **Workout Logging:** Log completed workouts, track reps/sets/duration, and save workout history.
* **Progress Tracking:** Visual reporting on workout frequency and active logging streaks.
* **Fully Responsive Design:** Optimized layouts for mobile, tablet, and desktop viewports.

---

## Technologies Used

* **React (v18+)** — UI component structure and application state
* **React Router (v6+)** — Client-side navigation and routing
* **PropTypes** — Runtime type checking for component props
* **Jest** — Testing framework and assertion library
* **React Testing Library** — Component-level testing and user interaction DOM simulation

---

## How to View (Installation Instructions)

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your system.

### Running Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/palesa890/react-fitness-tracker.git](https://github.com/palesa890/react-fitness-tracker.git)
   cd react-fitness-tracker
---
 **1. Install dependencies:**

````Bash
npm install
````
**2. Start the development server:**

````Bash
npm start

Open http://localhost:3000 to view the application in your browser.
````
**3. Run unit & component tests:**

````Bash
npm test
````
**4. Generate test coverage report:**

````Bash
npm test -- --coverage
````
---
## Project structure

````src/
├── components/
│   ├── Common/        # Reusable UI elements (Navbar, Footer, Button)
│   ├── Exercise/      # Exercise Card, List, Search, Filter & Detail components
│   ├── Media/         # AudioPlayer and VideoPlayer components
│   ├── Workout/       # DayCard, Planner, and WorkoutLog components
│   └── Progress/      # Progress chart and summary metrics
├── data/              # Mock datasets for exercises and media
├── pages/             # Route-level page views (Home, Exercises, Planner, History, Progress)
├── App.jsx            # Application shell & React Router routes setup
└── index.js           # DOM entry point
`````

## Component Descriptions

- **Navbar / Footer:** Provides main application navigation links and site-wide branding.
- **ExerciseCard & ExerciseList:** Handles displaying exercise summaries and rendering grid listings.
- **ExerciseDetail:** Shows full exercise details, muscle targets, and technique notes.
- **VideoPlayer & AudioPlayer:** Custom media controls for video demos and workout music/guides.
- **DayCard & WorkoutPlanner:** Interactive drag/add exercise controls organized by day of the week.
- **LogEntry & WorkoutLog:** Form and history elements to capture and display completed sessions.
- **ProgressTracker:** Overview metrics highlighting consistency and total completed routines.
---

## State Management

Application state flows down from parent pages and top-level providers using standard React hooks (`useState`, `useContext`, `useEffect`):

- **Global/Lifted State:** Selected plan items, workout logs, and user history are maintained at higher page-level components or shared context providers.
- **Local State:** Component-specific states (search input text, active tab selection, audio play/pause toggle) are encapsulated within their respective functional components.

## Routing

| **Route**        | **Page / View**      | **Description**                                      |
| ---------------- | -------------------- | ---------------------------------------------------- |
| `/`              | `Home`               | Landing page with quick stats and app overview       |
| `/exercises`     | `ExercisesPage`      | Filterable and searchable exercise library           |
| `/exercises/:id` | `ExerciseDetailPage` | Specific exercise details with embedded video player |
| `/planner`       | `PlannerPage`        | Weekly workout planner interface                     |
| `/history`       | `HistoryPage`        | Logged workout history and completed session details |
| `/progress`      | `ProgressPage`       | Visual charts and summary statistics                 |
---
