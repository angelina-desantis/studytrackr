import React, { useState, useEffect, useRef } from 'react';
import './styles/SessionHistory.css';
import NavigationBar from '../components/NavigationBar';

const API_BASE = 'http://localhost:8080';

function SessionHistory() {

  // Use ref to store interval ID
  const intervalRef = useRef(null);

  const [sessions, setSessions] = useState([]);
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showSessionPopup, setShowSessionPopup] = useState(false);
  const [dateSortOrder, setDateSortOrder] = useState("desc");


  // Groups sessions by date
  const groupSessionsByDate = (sessions) => {

    const grouped = {};
    sessions.forEach(session => {

      const dateKey = new Date(session.dateTime.startTime).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      });

      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }

      grouped[dateKey].push(session);
    });

    return grouped;
  };

  // Fetch session objects from the database
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch(`${API_BASE}/api/sessions/get`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load sessions");
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          setSessions([]);
          setFilteredSessions([]);
          return;
        }
        const sorted = [...data].sort(
          (a, b) => new Date(b.dateTime.startTime) - new Date(a.dateTime.startTime)
        );
        setSessions(sorted);
        setFilteredSessions(sorted);
      })
      .catch((err) => console.error("Failed to load sessions:", err));
  }, []);

  const groupedSessions = groupSessionsByDate(filteredSessions);

  // Simple time formatting (endtime/starttime)
  const formatTime = (time) => {

    return new Date(time).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Simple duration of session formatting (in session overview)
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

  // Changes session output based on dropdown value (subject filter)
  const handleFilter = (subject) => {

    if (subject === "all") {
      setFilteredSessions(sessions);
    } else {
      const filtered = sessions.filter(
        session => session.subjectName === subject
      );
      setFilteredSessions(filtered);
    }

  };

  // Reflection buttons from study timer for session history object
  const ReadOnlyOptionButtons = ({ options, selectedValue }) => {
    return (
      <div className="option-buttons">
        {options.map(option => (
          <button key={option.value} className={`option-button ${selectedValue === option.value ? 'selected' : 'readonly'}`} disabled>
            {option.label}
          </button>
        ))}
      </div>
    );
  };

  // Handles deletions of session objects from history list
  const handleDeleteSession = async (sessionId) => {

    const confirmed = window.confirm("Are you sure you want to delete this session?");
    if (!confirmed) return;

    try {

      // deletes the session object from the sessions table
      const response = await fetch(`${API_BASE}/api/sessions/delete/${sessionId}`, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });

      if (!response.ok) {
        throw new Error("Failed to delete session");
      }

      // Remove from frontend state after successful delete
      const updatedSessions = sessions.filter(s => s.id !== sessionId);
      setSessions(updatedSessions);
      setFilteredSessions(updatedSessions);

    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete session.");
    }
  };

  // Opens selected session from history list
  const openSessionPopup = (session) => {
    setSelectedSession(session);
    setShowSessionPopup(true);
  };

  // Closes popped up session info page
  const closeSessionPopup = () => {
    setShowSessionPopup(false);
    setSelectedSession(null);
  };


  return (
    <div className="session-history-container">
      <NavigationBar />
      <br></br>
      <br></br>
      <br></br>
      <br></br>

      {/* Header Section */}
      <div className="session-header" >
        <h1 className="session-title">Study Session History</h1>
        <p className="session-subtitle">Review and manage your past study sessions</p>
      </div>

      <div className="sessionhistory-content">

        {/* Subject Filter Card */}
        <div className="filter-card">
          <strong><h3>Filter study sessions by subject:</h3></strong>

          <select className="subject-filter" onChange={(e) => handleFilter(e.target.value)}>
            <option value="all">All Subjects</option>
            {[...new Set(sessions.map(s => s.subjectName))].map(subject => (
              <option value={subject} key={subject}>{subject}</option>
            ))}
          </select>

        </div>

        {/* Session History Card */}
        {filteredSessions.length === 0 ? (
          <div className="empty-history">
            <h3>No Study Sessions Found</h3>
            <p>You have not had any study sessions for this subject yet. </p>
          </div>
        ) : (

          <div className="session-list">

            {Object.entries(groupedSessions).map(([date, sessions]) => {

              const totalMinutes = sessions.reduce((sum, s) => sum + s.activeDuration, 0);

              return (
                <div className="history-card">
                  <div key={date} className="session-day-group"> {/* one box per day */}

                    {/* Day Header */}
                    <div className="session-day-header">
                      <span className="date-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" width="16" height="16" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7H3v12a2 2 0 0 0 2 2z" />
                        </svg>
                      </span>

                      <h3>{date}</h3>

                    </div>

                    {/* Day Summary */}
                    <div className="session-times">
                      {sessions.length} session{sessions.length > 1 ? "s" : ""} • {formatDuration(totalMinutes)} total
                    </div>

                    {/* Sessions for the day */}
                    {sessions.map(session => (
                      <div key={session.id} className="session-item" onClick={() => openSessionPopup(session)}>

                        {/* Delete button */}
                        <button className="delete-session-button" onClick={(e) => { e.stopPropagation(); handleDeleteSession(session.id); }} title="Delete session"> <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" width="16" height="16" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4m-4 0a1 1 0 00-1 1v1h6V4a1 1 0 00-1-1m-4 0h4" /></svg> </button>

                        <div className="session-subject">{session.subjectName}</div>

                        {/* Session time and duration */}
                        <div className="session-time">
                          <span className="time-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" width="16" height="16" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="10" strokeWidth="2" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6l4 2" />
                            </svg>
                          </span>
                          <span className="session-clock">
                            {formatTime(session.dateTime.startTime)}
                            {session.dateTime.endTime ? ` - ${formatTime(session.dateTime.endTime)}` : " — in progress"}
                          </span>
                          <span className="session-length">{formatDuration(session.activeDuration)}</span>
                        </div>

                        {/* Notes box */}
                        {session.sessionNotes && (
                          <div className="session-notes-box">
                            {"Note: " + session.sessionNotes}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        )}

      </div>

      {/*Session Info Popup when user clicks session object in history list */}
      {showSessionPopup && selectedSession.subjectName && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close-button" onClick={closeSessionPopup}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 5L5 15M5 5l10 10" />
              </svg>
            </button>

            <div className="session-complete-card">

              <h2 className="session-complete-title">Study Session Details</h2>

              {/* Session Overview */}
              <div className="session-overview">
                <h3 className="overview-title">Session Overview</h3>

                <div className="overview-fields">

                  <div className="overview-field">
                    <span className="field-label">Subject:</span>
                    <span className="field-value">{selectedSession.subjectName}</span>
                  </div>

                  <div className="overview-field">
                    <span className="field-label">Duration:</span>
                    <span className="field-value">
                      {formatDuration(selectedSession.activeDuration)}
                    </span>
                  </div>

                  <div className="overview-field">
                    <span className="field-label">Completed:</span>
                    <span className="field-value">
                      {selectedSession.dateTime?.endTime
                        ? new Date(selectedSession.dateTime.endTime).toLocaleString()
                        : "Session still in progress"}
                    </span>
                  </div>

                </div>
              </div>

              {/* Energy Level */}
              <div className="reflection-section">
                <label className="reflection-question">How was your energy level?</label>

                <ReadOnlyOptionButtons
                  options={[
                    { value: 1, label: 'Low' },
                    { value: 2, label: 'Fair' },
                    { value: 3, label: 'Good' },
                    { value: 4, label: 'Great' },
                    { value: 5, label: 'High' }
                  ]}
                  selectedValue={selectedSession.reflection?.energyLevel}
                />
              </div>

              {/* Focus Level */}
              <div className="reflection-section">
                <label className="reflection-question">How was your focus?</label>

                <ReadOnlyOptionButtons
                  options={[
                    { value: 1, label: 'Poor' },
                    { value: 2, label: 'Fair' },
                    { value: 3, label: 'Good' },
                    { value: 4, label: 'Great' },
                    { value: 5, label: 'Laser' }
                  ]}
                  selectedValue={selectedSession.reflection?.focusLevel}
                />
              </div>

              {/* Reflection Notes */}
              <div className="reflection-section">
                <label className="reflection-question">Reflection Notes</label>

                <p className="reflection-textarea">
                  {selectedSession.reflection?.reflectionNotes || "No reflection notes recorded for this session."}
                </p>
              </div>

              {/* Session Notes */}
              <div className="reflection-section">
                <label className="reflection-question">Session Notes</label>

                <p className="reflection-textarea">
                  {selectedSession.sessionNotes || "No session notes recorded."}
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default SessionHistory;
