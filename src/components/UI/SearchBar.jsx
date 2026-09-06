import React from "react";
import PropTypes from "prop-types";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search exercises...",
}) {
  return (
    <div style={{ margin: "1rem 0", width: "100%" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          borderRadius: "8px",
          border: "1px solid #cbd5e1",
          fontSize: "1rem",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};
