import React, {useState, useEffect} from "react";
import NavigationBar from "../components/NavigationBar";
import "./styles/Dashboard.css";



 // Simple time formatting (dashboard)
  const formatDuration = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hrs > 0) {
      return `${hrs}h ${mins}m ${secs}s`;
    } else if (mins > 0) {
      return `${mins}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };




function Dashboard() {

  const [sessions, setSessions] = useState([]);

  // Total time studied (in seconds)
const totalTime = sessions.reduce((sum, s) => sum + (s.activeDuration || 0), 0);

// Average session length (in seconds)
const avgSession = sessions.length > 0 ? Math.floor(totalTime / sessions.length) : 0;

// Longest session (optional nice stat)
const longestSession = sessions.length > 0 ? Math.max(...sessions.map(s => s.activeDuration || 0)) : 0;

// Total sessions count
const totalSessions = sessions.length;

// Group total time per subject
const subjectTimeMap = {};

sessions.forEach(session => {
  const subject = session.subjectName;
  const duration = session.activeDuration || 0;

  if (!subjectTimeMap[subject]) {
    subjectTimeMap[subject] = 0;
  }

  subjectTimeMap[subject] += duration;
});

// Find most studied subject
let mostStudiedSubject = null;
let mostStudiedTime = 0;

for (const subject in subjectTimeMap) {
  if (subjectTimeMap[subject] > mostStudiedTime) {
    mostStudiedTime = subjectTimeMap[subject];
    mostStudiedSubject = subject;
  }
}

// Fetch session objects from the database
  useEffect(() => {

    fetch("http://localhost:8080/api/sessions/get", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
      .then(res => res.json())
      .then(data => {

        const sorted = [...data].sort(
          (a, b) => new Date(b.dateTime.startTime) - new Date(a.dateTime.startTime)
        );

        setSessions(sorted);

      })
      .catch(err => console.error("Failed to load sessions:", err));

  }, []);

  return (
    <div className="dashboard-container">
      <NavigationBar />
      <br></br>
      <br></br>
      <br></br>
      <br></br>

      <div className="dashboard-content">

        {/* Header */}
       <div className="dashboard-header" >
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Review and manage your past study sessions</p>
      </div>

        {/* Stat Cards */}
        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-title">Total Study Time</div>
            <div className="stat-value">{formatDuration(totalTime)}</div>
            <div className="stat-sub">All time</div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Total Sessions</div>
            <div className="stat-value">{totalSessions}</div>
            <div className="stat-sub">Study Sessions</div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Average Session</div>
            <div className="stat-value">{formatDuration(avgSession)}</div>
            <div className="stat-sub">Per session</div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Most Studied</div>
            <div className="stat-value">{mostStudiedSubject || "N/A"}</div>
            <div className="stat-sub">{formatDuration(mostStudiedTime)} total</div>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="quick-actions-card">
          <h3>Quick Actions</h3>
          <p>Start a new study session or manage your goals</p>

          <div className="quick-buttons">
            <button className="primary-btn" onClick={() => (window.location.href = "/timer")}>Start Study Session</button>
            <button className="secondary-btn">Manage Goals</button>
            <button className="secondary-btn">View Analytics</button>
          </div>
        </div>

        {/* Placeholder Sections */}
        <div className="placeholder-card">
          <h3>Study Time Trend</h3>
          <p>Graph coming soon...</p>
        </div>

        <div className="placeholder-row">
          <div className="placeholder-card">
            <h3>Time by Subject</h3>
            <p>Coming soon...</p>
          </div>

          <div className="placeholder-card">
            <h3>Subject Rankings</h3>
            <p>Coming soon...</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

