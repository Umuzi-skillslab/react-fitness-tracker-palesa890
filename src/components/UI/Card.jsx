import React, { useState } from "react";
import PropTypes from "prop-types";

export default function Card({
  children,
  title = "",
  highlighted = false,
  onClick = null,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const style = {
    backgroundColor: highlighted ? "#eff6ff" : "#ffffff",
    border: highlighted ? "2px solid #3b82f6" : "1px solid #e2e8f0",
    borderRadius: "10px",
    padding: "1.25rem",
    boxShadow: isHovered
      ? "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
      : "0 1px 3px rgba(0, 0, 0, 0.1)",
    transform: isHovered && onClick ? "translateY(-2px)" : "none",
    transition: "all 0.2s ease",
    cursor: onClick ? "pointer" : "default",
  };

  return (
    <div
      style={style}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {title && (
        <h3 style={{ marginTop: 0, marginBottom: "0.75rem", color: "#1e293b" }}>
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  highlighted: PropTypes.bool,
  onClick: PropTypes.func,
};
