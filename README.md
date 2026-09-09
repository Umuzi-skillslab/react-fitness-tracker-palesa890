# FitTrack Pro — Fitness Tracker App

A modern, responsive React web application that helps users discover exercises, customize weekly workout routines, log completed sessions, and monitor physical progress over time.

---

## Project Overview

**FitTrack Pro** provides an intuitive workout management platform. Users can search and filter an exercise library, watch instructional media, curate weekly workout schedules, track set/rep history, and analyze fitness consistency using visual volume charts.

---

## Features List

* **Exercise Library & Discovery:** Search and filter exercises by target muscle group and category.
* **Instructional Media:** Embedded video demos and audio tracks for guided movement.
* **Weekly Workout Planner:** Schedule exercises across Monday through Sunday.
* **Workout Logging:** Record completed sets, reps, and weights with instant history updates.
* **Progress Analytics:** Visual volume history charts and summary statistics.
* **Responsive Design:** Native mobile, tablet, and desktop viewports.

---

## Technologies Used

* **React (v18+)** — Component-driven UI development
* **React Router (v6+)** — Client-side SPA routing and navigation
* **PropTypes** — Runtime prop type validation
* **Jest & Vitest** — Unit and integration test runner execution
* **React Testing Library** — DOM interaction testing and component assertions

---

## Installation & Setup Instructions

### Prerequisites
* [Node.js](https://nodejs.org/) (v16+ recommended) and `npm`

### Setup Commands
```bash
# Clone repository
git clone [https://github.com/palesa890/react-fitness-tracker.git](https://github.com/palesa890/react-fitness-tracker.git)
cd react-fitness-tracker

# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm start

# Run unit & integration tests
npm test

# Generate test coverage report
npm test -- --coverage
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
## Testing Strategy & Coverage Report

The testing suite utilizes **React Testing Library** and **Vitest / Jest** to verify UI interactions, state updates, edge-case handling, and helper calculations across **87 passing tests in 10 test files**.

### Coverage Summary (v8 Report)

```text
-------------------------------|---------|----------|---------|---------|
File                           | % Stmts | % Branch | % Funcs | % Lines |
-------------------------------|---------|----------|---------|---------|
All files                      |   87.79 |    81.36 |   85.07 |   87.79 |
 src                           |   92.72 |    78.94 |      80 |   92.72 |
 src/components/Exercise       |     100 |      100 |     100 |     100 |
 src/components/Media          |      50 |    84.61 |   66.66 |      50 |
 src/components/UI             |   72.33 |       60 |   72.72 |   72.33 |
 src/components/WorkoutLog     |     100 |    84.84 |   77.77 |     100 |
 src/components/WorkoutPlanner |     100 |      100 |     100 |     100 |
 src/components/common         |     100 |      100 |     100 |     100 |
 src/pages                     |     100 |    88.46 |     100 |     100 |
 src/utils                     |   79.62 |    58.33 |   66.66 |   79.62 |
-------------------------------|---------|----------|---------|---------|
````

## Screenshots

1. **Home Page**
2. **Exercises Page with Filters**
3. **Exercise Detail Page with Video**
4. **Workout Planner Page**
5. **Workout History Page**
6. **Progress Tracking Page**
7. **Mobile Responsive View**
8. **Test Coverage Report**

## Future Enhancements

- **`localStorage` / Backend Persistence:** Save logs and custom plans permanently across browser sessions.
- **Custom Exercise Creation:** Allow users to define custom exercises and muscle categories.
- **Rest Timer:** Integrated countdown timer between sets.