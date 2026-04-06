import React, { useState, useEffect } from "react";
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
  const [subjectMeta, setSubjectMeta] = useState({});

  const [scheduledSessions, setScheduledSessions] = useState([]);
  const [filter, setFilter] = useState("all"); // day | week | month

  useEffect(() => {
    fetch("http://localhost:8080/api/events/get", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setScheduledSessions(data))
      .catch((err) => console.error("Failed to load scheduled sessions:", err));
  }, []);

  const getFilteredSessions = () => {
    const now = new Date().getTime();

    return scheduledSessions
      .filter((session) => {
        const start = new Date(session.dateTime.startTime).getTime();

        if (start < now) return false;

        const diff = start - now;

        if (filter === "day") {
          return diff <= 24 * 60 * 60 * 1000;
        }

        if (filter === "week") {
          return diff <= 7 * 24 * 60 * 60 * 1000;
        }

        if (filter === "month") {
          return diff <= 30 * 24 * 60 * 60 * 1000;
        }

        if (filter === "all") {
          return true;
        }

        return true;
      })
      .sort(
        (a, b) =>
          new Date(a.dateTime.startTime) -
          new Date(b.dateTime.startTime)
      );
  };

  const getCountdown = (startTime) => {
    const now = new Date();
    const target = new Date(startTime);

    const diff = target - now;

    if (diff <= 0) return "Started";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}d ${hrs}h`;
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  // Load subject colors from localStorage
  useEffect(() => {
    const meta = JSON.parse(localStorage.getItem("studytrackr_subject_meta") || "{}");
    setSubjectMeta(meta);
  }, []);

  // Fetch sessions
  useEffect(() => {
    fetch("http://localhost:8080/api/sessions/get", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const sorted = [...data].sort(
          (a, b) =>
            new Date(b.dateTime.startTime) -
            new Date(a.dateTime.startTime)
        );

        setSessions(sorted);
      })
      .catch((err) => console.error("Failed to load sessions:", err));
  }, []);

  // Stats
  const totalTime = sessions.reduce(
    (sum, s) => sum + (s.activeDuration || 0),
    0
  );

  const totalSessions = sessions.length;

  const avgSession =
    totalSessions > 0 ? Math.floor(totalTime / totalSessions) : 0;

  const longestSession =
    sessions.length > 0
      ? Math.max(...sessions.map((s) => s.activeDuration || 0))
      : 0;

  // Group time by subject
  const subjectTimeMap = {};

  sessions.forEach((session) => {
    const subject = session.subjectName;
    const duration = session.activeDuration || 0;

    if (!subjectTimeMap[subject]) {
      subjectTimeMap[subject] = 0;
    }

    subjectTimeMap[subject] += duration;
  });

  // Most studied subject
  let mostStudiedSubject = null;
  let mostStudiedTime = 0;

  for (const subject in subjectTimeMap) {
    if (subjectTimeMap[subject] > mostStudiedTime) {
      mostStudiedTime = subjectTimeMap[subject];
      mostStudiedSubject = subject;
    }
  }


  const getSubjectIdByName = (sessions, subjectName) => {
    const session = sessions.find(s => s.subjectName === subjectName);
    return session?.subjectId;
  };

  // Rankings (with color)
  const rankedSubjects = Object.entries(subjectTimeMap)
  .map(([subject, time]) => {
    const session = sessions.find(s => s.subjectName === subject);

    const subjectId = session?.subjectId;

    return {
      subject,
      time,
      color:
        subjectId && subjectMeta[String(subjectId)]
          ? subjectMeta[String(subjectId)].color
          : "#3B82F6",
    };
  })
  .sort((a, b) => b.time - a.time)
  .slice(0, 5);

  return (
    <div className="dashboard-container">
      <NavigationBar />

      <br />
      <br />
      <br />
      <br />

      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">
            Review and manage your past study sessions
          </p>
        </div>

        {/* Stats */}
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
            <div className="stat-sub">
              {formatDuration(mostStudiedTime)} total
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-card">
          <h3>Quick Actions</h3>
          <p>Start a new study session or manage your goals</p>

          <div className="quick-buttons">
            <button
              className="primary-btn"
              onClick={() => (window.location.href = "/timer")}
            >
              Start Study Session
            </button>
            <button className="secondary-btn">Manage Goals</button>

          </div>
        </div>

        {/* Placeholders */}
        <div className="placeholder-card">
          <h3>Study Time Trend</h3>
          <p>Graph coming soon...</p>
        </div>

        <div className="dashboard-bottom">

          {/* TOP ROW (2 CARDS SIDE BY SIDE) */}
          <div className="dashboard-top-row">

            <div className="placeholder-card">
              <h3>Time by Subject</h3>
              <p>Coming soon...</p>
            </div>

            <div className="placeholder-card">
              <h3>Subject Rankings</h3>
              <p className="ranking-subtext">Your most studied subjects</p>

              {rankedSubjects.length === 0 ? (
                <p className="no-data-text">No subjects yet</p>
              ) : (
                <div className="ranking-list">
                  {rankedSubjects.map((item, index) => (
                    <div key={item.subject} className="ranking-item">

                      <div
                        className="ranking-color-bar"
                        style={{ backgroundColor: item.color }}
                      />

                      <div className="ranking-content">

                        <div className="ranking-top">
                          <div className="ranking-left">
                            <div className="ranking-number">{index + 1}</div>
                            <div className="ranking-subject">{item.subject}</div>
                          </div>

                          <div className="ranking-time">
                            {formatDuration(item.time)}
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* BOTTOM ROW (FULL WIDTH UPCOMING) */}
          <div className="placeholder-card">

            <h3>Upcoming Sessions</h3>
            <p className="ranking-subtext">
              Your scheduled study sessions
            </p>

            {/* FILTERS */}
            <div className="filter-buttons">
              <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={filter === "day" ? "active" : ""}
                onClick={() => setFilter("day")}
              >
                Day
              </button>
              <button
                className={filter === "week" ? "active" : ""}
                onClick={() => setFilter("week")}
              >
                Week
              </button>
              <button
                className={filter === "month" ? "active" : ""}
                onClick={() => setFilter("month")}
              >
                Month
              </button>
            </div>

            {/* LIST */}
            <div className="session-list">
              {getFilteredSessions().length === 0 ? (
                <p className="no-data-text">No upcoming sessions</p>
              ) : (
                getFilteredSessions().map((session) => {
                  const start = session.dateTime.startTime;

                  return (
                    <div key={session.id} className="session-card">

                      <div
                        className="session-color-bar"
                        style={{
                          backgroundColor:
                            subjectMeta[String(session.subjectId)]?.color ||
                            "#3B82F6",
                        }}
                      />

                      <div className="session-content">

                        <div className="session-top">
                          <div className="session-subject">
                            {session.subjectName}
                          </div>

                          <div className="session-countdown">
                            Starts in {getCountdown(start)}
                          </div>
                        </div>

                        <div className="session-time">
                          Starts at {new Date(start).toLocaleString()}
                        </div>

                      </div>

                    </div>
                  );
                })
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;