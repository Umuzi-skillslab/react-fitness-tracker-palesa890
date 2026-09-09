import React from "react";
import PropTypes from "prop-types";

export default function Badge({ label, type = "category" }) {
  const getColors = () => {
    if (type === "difficulty") {
      switch (label.toLowerCase()) {
        case "beginner":
          return { bg: "#dcfce7", text: "#15803d" };
        case "intermediate":
          return { bg: "#fef3c7", text: "#b45309" };
        case "advanced":
          return { bg: "#fee2e2", text: "#b91c1c" };
        default:
          return { bg: "#f3f4f6", text: "#374151" };
      }
    }
    return { bg: "#dbeafe", text: "#1e40af" };
  };

  const { bg, text } = getColors();

  return (
    <span
      style={{
        backgroundColor: bg,
        color: text,
        padding: "0.25rem 0.6rem",
        borderRadius: "9999px",
        fontSize: "0.75rem",
        fontWeight: "600",
        display: "inline-block",
      }}
    >
      {label}
    </span>
  );
}

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.oneOf(["category", "difficulty", "muscle"]),
};
