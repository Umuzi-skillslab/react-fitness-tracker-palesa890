import React from "react";
import PropTypes from "prop-types";
import WorkoutLog from "../components/WorkoutLog/WorkoutLog";

export default function HistoryPage({ logs, onAddManualLog }) {
  return (
    <div>
      <WorkoutLog logs={logs} onAddManualLog={onAddManualLog} />
    </div>
  );
}

HistoryPage.propTypes = {
  logs: PropTypes.array.isRequired,
  onAddManualLog: PropTypes.func.isRequired,
};
