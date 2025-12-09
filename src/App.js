import React, { useState } from "react";
import "./App.css";

function App() {
  const [showLoginOptions, setShowLoginOptions] = useState(false);

  const handleLoginClick = () => {
    setShowLoginOptions((prev) => !prev);
  };

  return (
    <div className="app">
      <div className="overlay" />

      <header className="navbar">
        <div className="logo">
          <span className="logo-dot" />
          <span>AI Multi-Agent</span>
        </div>

        <div className="nav-buttons">
          <button className="btn btn-outline">Sign Up</button>
          <div className="login-wrapper">
            <button className="btn btn-filled" onClick={handleLoginClick}>
              Login
            </button>

            {showLoginOptions && (
              <div className="login-dropdown">
                <button className="dropdown-btn">Login as User</button>
                <button className="dropdown-btn">Login as Delivery Partner</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="hero">
        <div className="hero-text">
          <h1>
            AI-Based Multi-Agent Framework
            <span className="accent"> for Distributed Task Automation</span>
          </h1>
          <p>
            A decentralized marketplace where intelligent agents and humans
            collaborate to handle micro-level errands like grocery pickup,
            parcel delivery, and medicine collection — efficiently and in real time.
          </p>

          <div className="hero-actions">
            <button className="btn btn-filled">Get Started</button>
            <button className="btn btn-outline">Learn More</button>
          </div>
        </div>

        <div className="hero-card">
          <h2>Quick Task Preview</h2>
          <p className="hero-card-sub">
            See how agents plan, negotiate, and route your task.
          </p>

          <div className="task-pill">
            <span className="pill-label">Sample Task</span>
            <span className="pill-text">
              Pickup groceries from Local Mart and deliver to 4th Cross, JP Nagar.
            </span>
          </div>

          <div className="task-steps">
            <div className="step">
              <span className="step-dot" />
              <span>Task created by user</span>
            </div>
            <div className="step">
              <span className="step-dot" />
              <span>Agents negotiate cost & time</span>
            </div>
            <div className="step">
              <span className="step-dot" />
              <span>Best route computed & assigned</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
