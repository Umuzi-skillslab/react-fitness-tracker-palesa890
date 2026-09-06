import React from "react";
import PropTypes from "prop-types";

export default function Button({
  children,
  onClick = () => {},
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
}) {
  const baseStyle = {
    padding: "0.6rem 1.25rem",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: disabled ? "not-allowed" : "pointer",
    border: "none",
    transition: "all 0.2s ease-in-out",
    opacity: disabled ? 0.6 : 1,
  };

  const variants = {
    primary: { backgroundColor: "#2563eb", color: "#ffffff" },
    secondary: { backgroundColor: "#475569", color: "#ffffff" },
    danger: { backgroundColor: "#dc2626", color: "#ffffff" },
    outline: {
      backgroundColor: "transparent",
      border: "2px solid #2563eb",
      color: "#2563eb",
    },
  };

  const selectedStyle = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...baseStyle, ...selectedStyle }}
      className={className}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  type: PropTypes.string,
  variant: PropTypes.oneOf(["primary", "secondary", "danger", "outline"]),
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
