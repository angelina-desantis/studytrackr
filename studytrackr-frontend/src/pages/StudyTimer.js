import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom'; // used to send the user back to the overview page
import './styles/StudyTimer.css';
import NavigationBar from '../components/NavigationBar';

function StudyTimer() {

  // react-router hook so we can redirect after saving a reflection
  const navigate = useNavigate();

  // Backend connection code - commented out for now
  // const [subjects, setSubjects] = useState([]);
  // const [newSubject, setNewSubject] = useState("");

  // // Load subjects from backend
  // useEffect(() => {
  //   fetchSubjects();
  // }, []);

  // const fetchSubjects = () => {
  //   fetch("http://localhost:8080/subjects")
  //     .then(response => response.json())
  //     .then(data => setSubjects(data));
  // };

  // // Add subject to database
  // const addSubject = () => {
  //   if (!newSubject) return;

  //   fetch("http://localhost:8080/subjects", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json"
  //     },
  //     body: JSON.stringify({ name: newSubject })
  //   })
  //     .then(response => response.json())
  //     .then(() => {
  //       setNewSubject("");
  //       fetchSubjects(); // refresh list after adding
  //     });
  // };

  // Timer state management
  const [timerState, setTimerState] = useState('idle'); // idle, running, or paused
  const [selectedSubjectId, setSelectedSubjectId] = useState(null); // set once we know the real subjects
  const [timerValue, setTimerValue] = useState(0); // in seconds
  const [sessionNotes, setSessionNotes] = useState('');
  const [showSessionComplete, setShowSessionComplete] = useState(false);
  const [sessionData, setSessionData] = useState(null); // information shown in the reflection modal
  const [sessionId, setSessionId] = useState(null); // id of the session created in the backend
  
  // Reflection form state
  const [energyLevel, setEnergyLevel] = useState(null);
  const [focusLevel, setFocusLevel] = useState(null);
  const [reflection, setReflection] = useState('');

  // Use ref to store interval ID
  const intervalRef = useRef(null);

  // Subjects loaded from the backend so their IDs match real Subject entities
  const [subjects, setSubjects] = useState([]);
  const [subjectsLoading, setSubjectsLoading] = useState(true);
  const [subjectsError, setSubjectsError] = useState(null);

  // Study tips data
  const studyTips = [
    {
      id: 1,
      text: 'Take regular breaks every 25-30 minutes to maintain focus',
      category: 'productivity'
    },
    {
      id: 2,
      text: 'Review your notes within 24 hours to improve retention',
      category: 'learning'
    },
    {
      id: 3,
      text: 'Stay hydrated and keep healthy snacks nearby',
      category: 'health'
    }
  ];

  // Load subjects belonging to the logged-in user from the backend
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setSubjectsError('You need to be logged in to load subjects.');
          setSubjectsLoading(false);
          return;
        }

        const response = await fetch('http://localhost:8080/api/subjects/get', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const text = await response.text();
          setSubjectsError(text || 'Unable to load subjects.');
          setSubjectsLoading(false);
          return;
        }

        const data = await response.json();
        /*
          data is a list of SubjectResponseDTOs: { id, subjectName } for the
          currently logged-in user. We keep the array minimal and use a
          default color for now.
        */
        const mapped = data.map((s, index) => ({
          id: s.id,
          // backend field is subjectName, we expose it as name for the UI
          name: s.subjectName,
          // simple color palette just for UI distinction
          color: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'][index % 5],
        }));

        setSubjects(mapped);

        // If there is at least one subject, pre-select the first one
        if (mapped.length > 0) {
          setSelectedSubjectId(mapped[0].id);
        }

        setSubjectsLoading(false);
      } catch (err) {
        console.error('Error loading subjects:', err);
        setSubjectsError('Error connecting to backend while loading subjects.');
        setSubjectsLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  // Format time from seconds to HH:mm:ss
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Timer functionality with useEffect
  useEffect(() => {
    if (timerState === 'running') {
      intervalRef.current = setInterval(() => {
        setTimerValue(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timerState]);

  // Get selected subject
  const selectedSubject = subjects.find(subj => subj.id === selectedSubjectId);

  // Button handlers
  const handleStart = async () => {
    if (!selectedSubjectId) {
      alert('Please select a subject before starting');
      return;
    }
    /*
      When a session starts we create a study session in the backend so that
      we have a session id that can later be completed with reflection info.
    */
    try {
      const token = localStorage.getItem('token'); // JWT created at login
      if (!token) {
        alert('You need to be logged in to start a session.');
        return;
      }

      const now = new Date();

      const response = await fetch('http://localhost:8080/api/sessions/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          // SessionStartDTO expects a startTime and subjectID
          startTime: now.toISOString(),
          subjectID: selectedSubjectId,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        alert(text || 'Unable to start study session.');
        return;
      }

      const data = await response.json();
      // Save the id returned from the backend so we can PATCH it on completion
      setSessionId(data.id);
      setTimerState('running');
    } catch (err) {
      console.error('Error starting session:', err);
      alert('Error connecting to backend while starting session.');
    }
  };

  const handlePause = () => {
    setTimerState('paused');
  };

  const handleResume = () => {
    setTimerState('running');
  };

  const handleStop = () => {
    setTimerState('idle');
    const selectedSubject = subjects.find(subj => subj.id === selectedSubjectId);
    const now = new Date();
    
    // Create session data
    const session = {
      subjectId: selectedSubjectId,
      subjectName: selectedSubject?.name || 'Unknown',
      duration: timerValue,
      completedAt: now.toLocaleString(),
      notes: sessionNotes
    };
    
    setSessionData(session);
    setShowSessionComplete(true);
  };

  const handleButtonClick = (buttonId) => {
    switch (buttonId) {
      case 'start':
        handleStart();
        break;
      case 'pause':
        handlePause();
        break;
      case 'resume':
        handleResume();
        break;
      case 'stop':
        handleStop();
        break;
      default:
        break;
    }
  };

  const handleSaveReflection = async () => {
    /*
      This function validates the reflection form and then sends a PATCH
      request to /api/sessions/complete/{id} so the backend can store
      the end time, duration, energy/focus levels and optional notes.
    */

    // Validation: require that a session exists and required fields are filled
    if (!sessionId) {
      alert('Unable to save: no active session found.');
      return;
    }

    if (!energyLevel || !focusLevel) {
      // All fields except the free-text reflection are required
      alert('Please select both your energy level and focus level before saving.');
      return;
    }

    if (!sessionData) {
      alert('Unable to save: missing session information.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You need to be logged in to save this reflection.');
        return;
      }

      const now = new Date();

      // Map the labels used in the UI to the 1–5 scale expected by the backend
      const energyMap = { low: 1, fair: 2, good: 3, great: 4, high: 5 };
      const focusMap = { poor: 1, fair: 2, good: 3, great: 4, laser: 5 };

      const body = {
        endTime: now.toISOString(),
        activeDuration: sessionData.duration, // seconds of the session
        sessionNotes: sessionNotes,
        energyLevel: energyMap[energyLevel],
        focusLevel: focusMap[focusLevel],
        reflectionNotes: reflection || '', // optional free-text field
      };

      const response = await fetch(`http://localhost:8080/api/sessions/complete/${sessionId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const text = await response.text();
        alert(text || 'Unable to save reflection.');
        return;
      }

      // After a successful save we reset state and send the user back
      // to the study session overview page.
      setTimerValue(0);
      setSessionNotes('');
      setEnergyLevel(null);
      setFocusLevel(null);
      setReflection('');
      setShowSessionComplete(false);
      setSessionData(null);
      setSessionId(null);

      // Navigate to your overview page (adjust the route if needed)
      navigate('/dashboard');
    } catch (err) {
      console.error('Error saving reflection:', err);
      alert('Error connecting to backend while saving reflection.');
    }
  };

  const handleSkipReflection = () => {
    // Reset without saving reflection
    setTimerValue(0);
    setSessionNotes('');
    setEnergyLevel(null);
    setFocusLevel(null);
    setReflection('');
    setShowSessionComplete(false);
    setSessionData(null);
  };

  // Format duration for display
  const formatDuration = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hrs > 0) {
      return `${hrs}hr ${mins}min`;
    }
    return `${mins}min`;
  };

  // Get control buttons based on timer state
  const getControlButtons = () => {
    if (timerState === 'idle') {
      return [
        {
          id: 'start',
          label: 'Start Session',
          icon: 'play',
          color: 'gray',
          disabled: !selectedSubjectId
        }
      ];
    } else if (timerState === 'running') {
      return [
        {
          id: 'pause',
          label: 'Pause Session',
          icon: 'pause',
          color: 'gray',
          disabled: false
        },
        {
          id: 'stop',
          label: 'Stop & Save',
          icon: 'stop',
          color: 'red',
          disabled: false
        }
      ];
    } else if (timerState === 'paused') {
      return [
        {
          id: 'resume',
          label: 'Resume',
          icon: 'play',
          color: 'gray',
          disabled: false
        },
        {
          id: 'stop',
          label: 'Stop & Save',
          icon: 'stop',
          color: 'red',
          disabled: false
        }
      ];
    }
    return [];
  };

  const controlButtons = getControlButtons();

  // Icon component helper
  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'play':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M3 2.5a.5.5 0 0 1 .83-.372l7 4.5a.5.5 0 0 1 0 .744l-7 4.5A.5.5 0 0 1 3 11.5v-9z"/>
          </svg>
        );
      case 'pause':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M5.5 3.5a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-1 0V4a.5.5 0 0 1 .5-.5zm5 0a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-1 0V4a.5.5 0 0 1 .5-.5z"/>
          </svg>
        );
      case 'stop':
        return (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M3.5 3.5a.5.5 0 0 0-1 0v9a.5.5 0 0 0 1 0v-9zm9 0a.5.5 0 0 0-1 0v9a.5.5 0 0 0 1 0v-9z"/>
            <rect x="4.5" y="3.5" width="7" height="9" rx="1"/>
          </svg>
        );
      default:
        return null;
    }
  };

  

  return (
    <div className="study-timer-container">
      <NavigationBar />
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      
      {/* Header Section */}
      <div className="timer-header">
        <h1 className="timer-title">Study Timer</h1>
        <p className="timer-subtitle">Focus on your studies and track your time effortlessly</p>
      </div>

      <div className="timer-content">
        {/* Main Timer Card */}
        <div className="timer-card">
          <h2 className="session-title">Current Session</h2>

          {/* Subject Selector */}
          <div className="subject-selector">
            <label htmlFor="subject-select" className="subject-label">
              Subject:
            </label>
            <select
              id="subject-select"
              className="subject-select"
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(Number(e.target.value))}
              disabled={timerState !== 'idle'}
              style={{
                borderLeftColor: selectedSubject?.color || '#3B82F6',
                opacity: timerState !== 'idle' ? 0.6 : 1,
                cursor: timerState !== 'idle' ? 'not-allowed' : 'pointer'
              }}
            >
              {subjects.map(subject => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
            {selectedSubject && (
              <span
                className="subject-color-indicator"
                style={{ backgroundColor: selectedSubject.color }}
              />
            )}
          </div>

          {/* Timer Display */}
          <div className="timer-display">
            <div className="timer-value">{formatTime(timerValue)}</div>
            <div className="timer-label">Elapsed Time</div>
          </div>

          {/* Control Buttons */}
          <div className="timer-controls">
            {controlButtons.map(button => (
              <button
                key={button.id}
                className={`control-button control-button-${button.color}`}
                disabled={button.disabled}
                onClick={() => handleButtonClick(button.id)}
              >
                <span className="button-icon">{renderIcon(button.icon)}</span>
                <span className="button-label">{button.label}</span>
              </button>
            ))}
          </div>

          {/* Session Notes */}
          <div className="session-notes">
            <label htmlFor="session-notes" className="notes-title">
              Session Notes (Optional)
            </label>
            <textarea
              id="session-notes"
              className="notes-textarea"
              placeholder="Add notes about what you studied..."
              value={sessionNotes}
              onChange={(e) => setSessionNotes(e.target.value)}
              maxLength={1000}
              rows={4}
            />
            <div className="notes-counter">
              {sessionNotes.length} / 1000 characters
            </div>
          </div>
        </div>

        {/* Study Tips Card */}
        <div className="tips-card">
          <h2 className="tips-title">Study Tips</h2>
          <ul className="tips-list">
            {studyTips.map(tip => (
              <li key={tip.id} className="tip-item">
                <span className="tip-bullet">•</span>
                <span className="tip-text">{tip.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Session Complete / Reflection Modal Popup */}
      {showSessionComplete && sessionData && (
        <div className="modal-overlay" onClick={handleSkipReflection}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-button" onClick={handleSkipReflection}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 5L5 15M5 5l10 10" />
              </svg>
            </button>
            <div className="session-complete-card">
            <h2 className="session-complete-title">Session Complete!</h2>

            {/* Session Overview */}
            <div className="session-overview">
              <h3 className="overview-title">Session Overview</h3>
              <div className="overview-fields">
                <div className="overview-field">
                  <span className="field-label">Subject:</span>
                  <span className="field-value">{sessionData.subjectName}</span>
                </div>
                <div className="overview-field">
                  <span className="field-label">Duration:</span>
                  <span className="field-value">{formatDuration(sessionData.duration)}</span>
                </div>
                <div className="overview-field">
                  <span className="field-label">Completed:</span>
                  <span className="field-value">{sessionData.completedAt}</span>
                </div>
              </div>
            </div>

            {/* Energy Level */}
            <div className="reflection-section">
              <label className="reflection-question">How was your energy level?</label>
              <div className="option-buttons">
                {[
                  { value: 'low', label: 'Low' },
                  { value: 'fair', label: 'Fair' },
                  { value: 'good', label: 'Good' },
                  { value: 'great', label: 'Great' },
                  { value: 'high', label: 'High' }
                ].map(option => (
                  <button
                    key={option.value}
                    className={`option-button ${energyLevel === option.value ? 'selected' : ''}`}
                    onClick={() => setEnergyLevel(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Focus Level */}
            <div className="reflection-section">
              <label className="reflection-question">How was your focus?</label>
              <div className="option-buttons">
                {[
                  { value: 'poor', label: 'Poor' },
                  { value: 'fair', label: 'Fair' },
                  { value: 'good', label: 'Good' },
                  { value: 'great', label: 'Great' },
                  { value: 'laser', label: 'Laser' }
                ].map(option => (
                  <button
                    key={option.value}
                    className={`option-button ${focusLevel === option.value ? 'selected' : ''}`}
                    onClick={() => setFocusLevel(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reflection Text */}
            <div className="reflection-section">
              <label htmlFor="reflection-text" className="reflection-question">
                Reflection (Optional)
              </label>
              <p className="reflection-help">
                Reflecting on your study sessions helps reinforce learning and improve future sessions
              </p>
              <textarea
                id="reflection-text"
                className="reflection-textarea"
                placeholder="What did you learn? What went well? What could be improved?"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                maxLength={2000}
                rows={5}
              />
              <div className="notes-counter">
                {reflection.length} / 2000 characters
              </div>
            </div>

            {/* Action Buttons */}
            <div className="reflection-actions">
              <button
                className="action-button action-button-outline"
                onClick={handleSkipReflection}
              >
                Skip for Now
              </button>
              <button
                className="action-button action-button-solid"
                onClick={handleSaveReflection}
              >
                Save Reflection
              </button>
            </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudyTimer;
