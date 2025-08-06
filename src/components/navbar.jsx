import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkStyle = (path) => ({
    color: location.pathname === path ? "#007bff" : "#ffffff",
    fontWeight: location.pathname === path ? "600" : "400",
    marginLeft: "1rem",
    textDecoration: "none",
    transition: "color 0.3s",
  });

  return (
    <div style={{ width: "100%" }}>
      <nav
        className="navbar navbar-expand-lg shadow-sm"
        style={{ backgroundColor: "#002B5B", width: "100%" }}
      >
        <div className="container">
          <Link
            className="navbar-brand fw-bold"
            to="/"
            style={{ color: "#ffffff" }}
          >
            Candidly
          </Link>

          <button
            className="navbar-toggler bg-light"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link to="/" style={linkStyle("/")}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/resume" style={linkStyle("/resume")}>
                  Resume
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/portfolio" style={linkStyle("/portfolio")}>
                  Portfolio
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/analyzer" style={linkStyle("/analyzer")}>
                  Analyzer
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
