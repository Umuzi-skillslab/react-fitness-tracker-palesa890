import React from "react";
import PropTypes from "prop-types";
import styles from "./common.module.css";

export default function Header({
  subtitle = "Your Personal Fitness & Workout Companion",
}) {
  return (
    <header className={styles.headerBanner}>
      <div className={styles.container}>
        <h1 className={styles.title}>FitTrack Pro</h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
    </header>
  );
}

Header.propTypes = {
  subtitle: PropTypes.string,
};
