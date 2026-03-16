import React, { useState, useEffect, useRef } from 'react';
import './styles/SessionHistory.css';
import NavigationBar from '../components/NavigationBar';

function SessionHistory() {

  // Use ref to store interval ID
  const intervalRef = useRef(null);

  const [sessions, setSessions] = useState([]);
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showSessionPopup, setShowSessionPopup] = useState(false);
  const [dateSortOrder, setDateSortOrder] = useState("desc");



  // Mock subjects data
  const subjects = [
    { id: 1, name: 'Mathematics', color: '#3B82F6' },
    { id: 2, name: 'Science', color: '#10B981' },
    { id: 3, name: 'History', color: '#F59E0B' },
    { id: 4, name: 'English', color: '#8B5CF6' },
    { id: 5, name: 'Physics', color: '#EF4444' }
  ];

  // Mock sessions data
  const mockSessions = [
    {
      id: 1,
      subject: "Mathematics",
      date: "2026-03-15",
      startTime: "2026-03-15T19:50:00",
      endTime: "2026-03-15T21:20:00",
      duration: 90,
      notes: "Worked on practice tests"
    },
    {
      id: 2,
      subject: "Science",
      date: "2026-03-15",
      startTime: "2026-03-15T14:29:00",
      endTime: "2026-03-15T14:59:00",
      duration: 30,
      notes: "Reviewed notes"
    },
    {
      id: 3,
      subject: "Science",
      date: "2026-03-14",
      startTime: "2026-03-14T18:08:00",
      endTime: "2026-03-14T19:38:00",
      duration: 90,
      notes: "Reviewed notes"
    }
  ];

  // Lists sessions from most recent to earliest
  useEffect(() => {

    const sorted = [...mockSessions].sort((a, b) =>
      new Date(b.startTime) - new Date(a.startTime)
    );

    setSessions(sorted);
    setFilteredSessions(sorted);
  }, []);

  // Groups sessions by date
  const groupSessionsByDate = (sessions) => {

    const grouped = {};
    sessions.forEach(session => {

      const dateKey = new Date(session.startTime).toLocaleDateString("en-US", {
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

  const groupedSessions = groupSessionsByDate(filteredSessions);

  // Simple time formatting
  const formatTime = (time) => {

    return new Date(time).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Simple duration of session formatting
  const formatDuration = (minutes) => {

    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hrs > 0) {
      return `${hrs}h ${mins}m`;
    }

    return `${mins}m`;

  };

  // Changes session output based on dropdown value
  const handleFilter = (subject) => {

    if (subject === "all") {
      setFilteredSessions(sessions);
    } else {
      const filtered = sessions.filter(
        session => session.subject === subject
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

  // Handles sessions that are deleted from the history list
  const handleDeleteSession = (sessionId) => {
    const confirmed = window.confirm("Are you sure you want to delete this session?");
    if (!confirmed) return;
    const updatedSessions = sessions.filter(s => s.id !== sessionId);
    setSessions(updatedSessions);
    setFilteredSessions(updatedSessions);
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
            {subjects.map((subject) => (
              <option value={subject.name} key={subject.id}>{subject.name}</option>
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

              const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);

              return (
                <div className="history-card">
                  <div key={date} className="session-day-group"> {/* <-- one box per day */}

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

                        <div className="session-subject">{session.subject}</div>

                        {/* Session time and duration */}
                        <div className="session-time">
                          <span className="time-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" width="16" height="16" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="10" strokeWidth="2" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6l4 2" />
                            </svg>
                          </span>
                          <span className="session-clock">{formatTime(session.startTime)} - {formatTime(session.endTime)}</span>
                          <span className="session-length">{formatDuration(session.duration)}</span>
                        </div>

                        {/* Notes box */}
                        {session.notes && (
                          <div className="session-notes-box">
                            {"Note: " + session.notes}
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
      {showSessionPopup && selectedSession && (
        <div className="modal-overlay" onClick={closeSessionPopup}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={closeSessionPopup}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 5L5 15M5 5l10 10" />
              </svg>
            </button>
            <div className="session-complete-card">

              <h2 className="session-complete-title">Study Session Details</h2>

              <div className="session-overview">
                <h3 className="overview-title">Session Info</h3>
                <div className="overview-fields">

                  <div className="overview-field">
                    <span className="field-label">Subject:</span>
                    <span className="field-value">{selectedSession.subject}</span>
                  </div>

                  <div className="overview-field">
                    <span className="field-label">Date completed:</span>
                    <span className="field-value">{selectedSession.date}</span>
                  </div>

                  <div className="overview-field">
                    <span className="field-label">Duration:</span>
                    <span className="field-value">{formatDuration(selectedSession.duration)}</span>
                  </div>

                  <div className="reflection-section">

                    {/* Energy Level Output */}
                    <label className="reflection-question">How was your energy level?</label>
                    <ReadOnlyOptionButtons
                      options={[
                        { value: 'low', label: 'Low' },
                        { value: 'fair', label: 'Fair' },
                        { value: 'good', label: 'Good' },
                        { value: 'great', label: 'Great' },
                        { value: 'high', label: 'High' }
                      ]}
                      selectedValue={selectedSession.energyLevel}
                    />
                  </div>

                  {/* Focus Level Output */}
                  <div className="reflection-section">
                    <label className="reflection-question">How was your focus?</label>
                    <ReadOnlyOptionButtons
                      options={[
                        { value: 'poor', label: 'Poor' },
                        { value: 'fair', label: 'Fair' },
                        { value: 'good', label: 'Good' },
                        { value: 'great', label: 'Great' },
                        { value: 'laser', label: 'Laser' }
                      ]}
                      selectedValue={selectedSession.focusLevel}
                    />
                  </div>

                </div>
              </div>

              <div className="reflection-section">
                <label className="reflection-question">Description</label>
                <p className="reflection-textarea">
                  {selectedSession.notes || "No notes recorded for this session."}
                </p>
              </div>

              <div className="reflection-section">
                <label className="reflection-question">Session Notes: </label>
                <p className="reflection-textarea">
                  {selectedSession.notes || "No notes recorded for this session."}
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

