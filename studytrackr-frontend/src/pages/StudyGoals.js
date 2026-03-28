import React from "react";
import "./styles/StudyGoals.css";
import NavigationBar from "../components/NavigationBar";

function PlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg
      className="study-goals-empty-icon"
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="36" cy="36" r="28" stroke="#D1D5DB" strokeWidth="2" />
      <circle cx="36" cy="36" r="16" stroke="#D1D5DB" strokeWidth="2" />
      <circle cx="36" cy="36" r="5" fill="#D1D5DB" />
    </svg>
  );
}

function StudyGoals() {
  return (
    <div className="study-goals-container">
      <NavigationBar />
      <br />
      <br />
      <br />
      <br />

      <div className="study-goals-inner">
        <header className="study-goals-page-header">
          <div className="study-goals-titles">
            <h1 className="study-goals-title">Study Goals</h1>
            <p className="study-goals-subtitle">
              Set targets and stay motivated to achieve them.
            </p>
          </div>
          <button type="button" className="study-goals-btn study-goals-btn-header">
            <PlusIcon />
            New Goal
          </button>
        </header>

        <section className="study-goals-card" aria-label="Your study goals">
          <div className="study-goals-empty">
            <TargetIcon />
            <h2 className="study-goals-empty-title">No goals yet</h2>
            <p className="study-goals-empty-text">
              Set study goals to track your progress and stay motivated!
            </p>
            <button type="button" className="study-goals-btn study-goals-btn-cta">
              <PlusIcon />
              Create Your First Goal
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default StudyGoals;
