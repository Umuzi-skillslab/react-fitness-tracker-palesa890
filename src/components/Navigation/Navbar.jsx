import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.navbarHeader}>
      <div className={styles.navbarContainer}>
        <NavLink to="/" className={styles.logo} onClick={closeMenu}>
          FitTrack<span>Pro</span>
        </NavLink>

        <button
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>

        <nav className={`${styles.navMenu} ${isOpen ? styles.activeMenu : ""}`}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="/exercises"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
            onClick={closeMenu}
          >
            Exercises
          </NavLink>
          <NavLink
            to="/planner"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
            onClick={closeMenu}
          >
            Planner
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
            onClick={closeMenu}
          >
            History
          </NavLink>
          <NavLink
            to="/progress"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
            onClick={closeMenu}
          >
            Progress
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
