import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
      <h1 style={{ fontSize: "4rem", color: "#dc2626", margin: 0 }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ color: "#64748b", marginBottom: "2rem" }}>
        The route you are trying to access does not exist or has been relocated.
      </p>
      <Button variant="primary" onClick={() => navigate("/")}>
        Return to Safety
      </Button>
    </div>
  );
}
