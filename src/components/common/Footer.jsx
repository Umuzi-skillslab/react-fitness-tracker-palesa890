import React from "react";
import styles from "./common.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>
          &copy; {new Date().getFullYear()} FitTrack Pro. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
