import { useState, useEffect, useCallback } from "react";
import { Calendar , dateFnsLocalizer } from 'react-big-calendar';
import DatePicker from 'react-datepicker'
import NavigationBar from "../components/NavigationBar";
import { format, parse, startOfWeek, getDay, isBefore, startOfDay, isSameDay, isWithinInterval } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-datepicker/dist/react-datepicker.css";
import './styles/Schedule.css';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const locales = {
    "en-US": enUS,
}

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
})

// Helper function to convert hex to rgba (copied from SubjectsPage)
const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${alpha})`;
};

function Schedule(){
    const [currentDate, setCurrentDate] = useState(new Date());
    const [view, setView] = useState('month');
    const [sessions, setSessions] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [selectedSubjectId, setSelectedSubjectId] = useState(null);
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [startDate, setStartDate] = useState(null);  
    const [endDate, setEndDate] = useState(null);  
    const [sessionNotes, setSessionNotes] = useState("");  
    const [reflectionNotes, setReflectionNotes] = useState("");  
    const [energyLevel, setEnergyLevel] = useState(3);
    const [focusLevel, setFocusLevel] = useState(3);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [previewSession, setPreviewSession] = useState(null);
    const [selectedSession, setSelectedSession] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [isCompleting, setIsCompleting] = useState(false);
    const isSelecting = previewSession !== null;
    
    const getToken = () => localStorage.getItem('token');

    const axiosConfig = {
        headers: {
            'Authorization': `Bearer ${getToken()}`,
            'Content-Type': `application/json`
        }
    };

    useEffect(() => {
        fetchSessions();
        fetchSubjects();
    }, []);

    // Fetch subjects from your backend
    const fetchSubjects = async () => {
        try {
            const response = await axios.get(`${API_URL}/subjects/get`, axiosConfig);
            console.log("Fetched subjects:", response.data);
            // Filter out deleted subjects
            const activeSubjects = response.data.filter(s => !s.deleted);
            setSubjects(activeSubjects);
        } catch (error) {
            console.error("Error fetching subjects:", error);
        }
    };

    // Fetch study sessions
    const fetchSessions = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_URL}/sessions/get`, axiosConfig);
            console.log("Fetched sessions:", response.data);
            
            // Convert StudySession objects to calendar events
            const formattedEvents = response.data.map(session => {
                // Ensure we have valid date objects
                const startTime = session.dateTime?.startTime ? new Date(session.dateTime.startTime) : new Date();
                const endTime = session.dateTime?.endTime ? new Date(session.dateTime.endTime) : null;
                
                // Check if session is completed (has end time)
                const isCompleted = endTime !== null;
                
                // For incomplete sessions, set end time to start time + 1 hour for display
                const displayEndTime = endTime || new Date(startTime.getTime() + 60 * 60 * 1000);
                
                return {
                    id: session.id,
                    title: session.subjectName || "Untitled",
                    description: session.sessionNotes || "",
                    start: startTime,
                    end: displayEndTime,
                    isCompleted: isCompleted,
                    reflection: session.reflection,
                    activeDuration: session.activeDuration || 0,
                    subjectName: session.subjectName,
                    originalSession: session
                };
            });
            
            setSessions(formattedEvents);
            setErrorMessage("");
        } catch (error) {
            console.error("Error fetching sessions:", error);
            setErrorMessage("Failed to load sessions. Please try again.");
        } finally {
            setLoading(false);
        }
    };
    
    // Start a new session
    const startSession = async () => {
        if (!selectedSubjectId || !startDate) {
            setErrorMessage("Please select a subject and start time");
            return;
        }

        setLoading(true);
        try {
            const startDTO = {
                subjectID: parseInt(selectedSubjectId), // Ensure it's a number
                startTime: startDate.toISOString()
            };

            console.log("Starting session with DTO:", startDTO);

            const response = await axios.post(
                `${API_URL}/sessions/create`,
                startDTO,
                axiosConfig
            );

            console.log("Session started successfully:", response.data);
            
            // Reset form
            setSelectedSubjectId(null);
            setSelectedSubject(null);
            setStartDate(null);
            setPreviewSession(null); // Clear preview
            
            // Refresh sessions
            await fetchSessions();
            setErrorMessage("");
        } catch (error) {
            console.error("Error starting session:", error);
            setErrorMessage(error.response?.data || "Failed to start session");
        } finally {
            setLoading(false);
        }
    };
    //Update an existing session
     const updateSession = async () => {
    if (!selectedSession || !startDate || !endDate) {
        setErrorMessage("Please select start and end time");
        return;
    }

    const now = new Date();

    if (startDate < now) {
        setErrorMessage("Start time cannot be in the past");
        return;
    }

    if (endDate <= startDate) {
        setErrorMessage("End time must be after start time");
        return;
    }

    setLoading(true);

    try {
        const updateDTO = {
            startTime: startDate.toISOString(),
            endTime: endDate.toISOString(),
            sessionNotes: sessionNotes || ""
        };

        console.log("Updating session with DTO:", updateDTO);

        const response = await axios.patch(
            `${API_URL}/sessions/update/${selectedSession.id}`,
            updateDTO,
            axiosConfig
        );

        console.log("Session updated:", response.data);

        await fetchSessions();
        closeModal();
        setErrorMessage("");

    } catch (error) {
        console.error("Error updating session:", error);
        setErrorMessage(error.response?.data || "Failed to update session");
    } finally {
        setLoading(false);
    }
};

    // Delete a session
    const deleteSession = async (sessionId) => {
        if (!sessionId) {
            setErrorMessage("Cannot delete: Session ID not found");
            return;
        }
        
        if (!window.confirm("Are you sure you want to delete this session?")) return;
        
        try {
            console.log("Deleting session with ID:", sessionId);
            await axios.delete(`${API_URL}/sessions/delete/${sessionId}`, axiosConfig);
            await fetchSessions();
            closeModal();
        } catch (error) {
            console.error("Delete error:", error);
            setErrorMessage(error.response?.data || "Failed to delete session");
        }
    };

    const isPastDate = (date) => {
        if (!date) return false;
        const today = startOfDay(new Date());
        return isBefore(date, today) && !isSameDay(date, today);
    };

    const isWithinSelectedRange = useCallback((date) => {
        if (!startDate || !endDate || !date) {
            return false;
        }
        return isWithinInterval(date, { start: startDate, end: endDate });
    }, [startDate, endDate]);

    const dayPropGetter = useCallback((date) => {
        if (!date || isSelecting) return {};
        const isPast = isPastDate(date);
        const isSelected = isWithinSelectedRange(date);
        
        let className = 'rbc-day-bg';
        let style = {};
        
        if (isPast) {
            className += ' past-date';
            style = {
                backgroundColor: '#f5f5f5',
                opacity: 0.5,
                cursor: 'not-allowed',
            };
        } else if (isSelected) {
            className += ' selected-date';
            style = {
                backgroundColor: '#cce5ff',
                border: '2px solid #007bff',
            };
        } else {
            className += ' future-date';
            style = {
                backgroundColor: '#ffffff',
            };
        }
        
        return { className, style };
    }, [isSelecting, isWithinSelectedRange]);

    const slotPropGetter = useCallback((date) => {
        if (!date || isSelecting) return {};
        const isPast = isPastDate(date);
        const isSelected = isWithinSelectedRange(date);
        
        let className = '';
        let style = {};
        
        if (isPast) {
            className = 'past-slot';
            style = {
                backgroundColor: '#f5f5f5',
                opacity: 0.5,
                cursor: 'not-allowed',
            };
        } else if (isSelected) {
            className = 'selected-slot';
            style = {
                backgroundColor: '#cce5ff',
                border: '1px solid #007bff',
            };
        } else {
            className = 'future-slot';
            style = {
                backgroundColor: '#ffffff',
            };
        }
        
        return { className, style };
    }, [isSelecting, isWithinSelectedRange]);

    const TimeSlotWrapper = useCallback(({ children, value }) => {
        if (!value || isSelecting) return <>{children}</>;
        const isPast = isPastDate(value);
        const isSelected = isWithinSelectedRange(value);
        let className = '';
        let style = {};
        
        if (isPast) {
            className = 'past-time-slot';
            style = {
                backgroundColor: '#f5f5f5',
                opacity: 0.5,
                cursor: 'not-allowed',
            };
        } else if (isSelected) {
            className = 'selected-time-slot';
            style = {
                backgroundColor: '#cce5ff',
                border: '1px solid #007bff',
            };
        } else {
            className = 'future-time-slot';
            style = {
                backgroundColor: '#ffffff',
            };
        }
        
        return (
            <div className={className} style={style}>
                {children}
            </div>
        );
    }, [isSelecting, isWithinSelectedRange]);

    // Custom event component with subject colors
    const EventComponent = useCallback(({ event }) => {
        if (!event || !event.start) return null;
        
        const isPast = isPastDate(event.start);
        const isCompleted = event.isCompleted;
        
        // Find subject to get its color
        const subject = subjects.find(s => s.subjectName === event.title);
        const subjectColor = subject ? getSubjectMeta(subject.id).color : '#007bff';
        
        let backgroundColor = subjectColor;
        if (isPast) backgroundColor = '#6c757d';
        if (isCompleted) backgroundColor = '#28a745';
        
        return (
            <div style={{
                backgroundColor,
                opacity: isPast ? 0.5 : 0.9,
                borderRadius: '4px',
                color: 'white',
                padding: '2px 5px',
                height: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                cursor: isPast ? 'not-allowed' : 'pointer',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
                <strong>{event.title}</strong>
                {isCompleted && ' ✓'}
            </div>
        );
    }, [subjects]);

    const closeModal = () => {
        setShowModal(false);
        setSelectedSession(null);
        setSessionNotes("");
        setReflectionNotes("");
        setEnergyLevel(3);
        setFocusLevel(3);
        setEndDate(null);
        setErrorMessage("");
        setIsCompleting(false);
    };

    const handleToday = () => {
        setCurrentDate(new Date());
    };

    const handleBack = () => {
        const newDate = new Date(currentDate);

        switch (view) {
            case 'month':
                newDate.setMonth(newDate.getMonth() - 1);
                break;
            case 'week':
                newDate.setDate(newDate.getDate() - 7);
                break;
            case 'day':
                newDate.setDate(newDate.getDate() - 1);
                break;
            case 'agenda':
                newDate.setDate(newDate.getDate() - 7);
                break;
            default:
                newDate.setMonth(newDate.getMonth() - 1);
        }
        setCurrentDate(newDate);
    };

    const handleNext = () => {
        const newDate = new Date(currentDate);

        switch (view) {
            case 'month':
                newDate.setMonth(newDate.getMonth() + 1);
                break;
            case 'week':
                newDate.setDate(newDate.getDate() + 7);
                break;
            case 'day':
                newDate.setDate(newDate.getDate() + 1);
                break;
            case 'agenda':
                newDate.setDate(newDate.getDate() + 7);
                break;
            default:
                newDate.setMonth(newDate.getMonth() + 1);
        }
        setCurrentDate(newDate);
    };

    const handleViewChange = (newView) => {
        setView(newView);
    };

    const handleSelectSlot = useCallback(({ start, end }) => {
        if (!start || !end) return;
        
        if (isPastDate(start)) {
            alert("Cannot select past dates or times!");
            return;
        }
        
        // Check if user has any subjects
        if (subjects.length === 0) {
            alert("Please create a subject first before starting a session!");
            return;
        }
        
        setStartDate(start);
        setEndDate(end);
        setIsCompleting(false);
        setSelectedSession(null);
        setSelectedSubjectId(null);

        setPreviewSession({
            id: "preview",
            title: "",
            start,
            end,
            isCompleted: false
        });
        
        // Scroll to the form
        document.querySelector('.event-creator-section')?.scrollIntoView({ behavior: 'smooth' });
    }, [subjects.length]);

    const handleSelectEvent = useCallback((event) => {
        if (!event || !event.start) return;
        
        if (isPastDate(event.start)) {
            alert("Cannot modify past sessions!");
            return;
        }
        
        console.log("Selected session event:", event);
        setPreviewSession(null);
        setSelectedSession(event);
        
        // If session is not completed, open completion modal
        if (!event.isCompleted) {
            setIsCompleting(true);
            setStartDate(new Date(event.start));
            setEndDate(new Date()); // Default to now
            setShowModal(true);
        } else {
            // Show completed session details
            const reflection = event.reflection || {};
            alert(
                `Session Details:\n` +
                `Subject: ${event.title}\n` +
                `Duration: ${Math.floor(event.activeDuration / 60)} minutes\n` +
                `Energy Level: ${reflection.energyLevel || 'N/A'}/5\n` +
                `Focus Level: ${reflection.focusLevel || 'N/A'}/5\n` +
                `Notes: ${event.description || 'No notes'}`
            );
        }
    }, []);

    const eventStyleGetter = (event) => {
        if (!event || !event.start) return { style: {} };
        
        const isPast = isPastDate(event.start);
        const isCompleted = event.isCompleted;
        
        // Find subject to get its color
        const subject = subjects.find(s => s.subjectName === event.title);
        const subjectColor = subject ? getSubjectMeta(subject.id).color : '#007bff';
        
        let backgroundColor = subjectColor;
        if (isPast) backgroundColor = '#6c757d';
        if (isCompleted) backgroundColor = '#28a745';
        
        const style = {
            backgroundColor,
            borderRadius: "4px",
            opacity: isPast ? 0.5 : 0.9,
            color: "white",
            border: "none",
            padding: "2px 5px",
            cursor: isPast ? "not-allowed" : "pointer",
        };
        return { style };
    };

    // Helper function to get subject meta (copied from SubjectsPage)
    const getSubjectMeta = (id) => {
        try {
            const meta = JSON.parse(localStorage.getItem('studytrackr_subject_meta')) || {};
            return meta[id] || { color: '#3B82F6', iconId: 'book' };
        } catch {
            return { color: '#3B82F6', iconId: 'book' };
        }
    };

    return (
        <>
            <NavigationBar />
            <div className="schedule-container">
                <div className="split-layout">
                    <div className="event-creator-section">
                        <h2>Schedule Study Session:</h2>
                        <div className="event-form">
                            {subjects.length === 0 ? (
                                <div className="warning-message">
                                    <p>No subjects found. Please create a subject first in the Subjects page.</p>
                                </div>
                            ) : (
                                <>
                                    <select
                                        value={selectedSubjectId || ""}
                                        onChange={(e) => {
                                            const subjectId = e.target.value;
                                            setSelectedSubjectId(subjectId);
                                            const subject = subjects.find(s => s.id === parseInt(subjectId));
                                            setSelectedSubject(subject);
                                        }}
                                        className="date-picker-input"
                                        disabled={loading}
                                    >
                                        <option value="">Select a subject</option>
                                        {subjects.map(subject => {
                                            const meta = getSubjectMeta(subject.id);
                                            return (
                                                <option key={subject.id} value={subject.id}>
                                                    {subject.subjectName}
                                                </option>
                                            );
                                        })}
                                    </select>

                                    {/* Start Date */}
                                    <div className="date-picker-group">
                                        <label>Start Time</label>
                                        <DatePicker
                                            selected={startDate}
                                            onChange={(date) => {
                                                setStartDate(date);
                                                if (!endDate || date >= endDate) {
                                                    const newEnd = new Date(date);
                                                    newEnd.setHours(newEnd.getHours() + 1);
                                                    setEndDate(date);
                                                }
                                            }}
                                            showTimeSelect
                                            timeFormat="HH:mm"
                                            timeIntervals={15}
                                            dateFormat="MMMM d, yyyy h:mm aa"
                                            placeholderText="Select start time"
                                            minDate={new Date()}
                                            filterTime={(time) => {
                                                const now = new Date();
                                                if (time.toDateString() === now.toDateString()){
                                                    return time > now;
                                                }
                                                return true;
                                            }}
                                            className="date-picker-input"
                                            disabled={loading}
                                        />
                                    </div>

                                    {/* End Date */}
                                    <div className="date-picker-group">
                                        <label>End Time</label>
                                        <DatePicker
                                            selected={endDate}
                                            onChange={(date) => 
                                                setEndDate(date)}                                                
                                            showTimeSelect
                                            timeFormat="HH:mm"
                                            timeIntervals={15}
                                            dateFormat="MMMM d, yyyy h:mm aa"
                                            placeholderText="Select end time"
                                            minDate={startDate || new Date()}
                                            filterTime={(time) =>{
                                                const now = new Date();
                                                if (time.toDateString() === now.toDateString()){
                                                    if (startDate){
                                                    return time > startDate;
                                                }
                                                return time > now;
                                            }
                                            if (startDate && time.toDateString() === startDate.toDateString()){
                                                return time > startDate;
                                            }
                                            return true;
                                        }}
                                            className="date-picker-input"
                                        />
                                    </div>

                                    <button
                                        onClick={startSession}
                                        disabled={!selectedSubjectId || !startDate || loading}
                                        className="add-event-btn"
                                    >
                                        {loading ? "Starting..." : "Schedule Session"}
                                    </button>
                                </>
                            )}
                            {errorMessage && <div className="error-message">{errorMessage}</div>}
                        </div>
                    </div>

                    {/* Calendar Section */}
                    <div className="calendar-section">
                        <h2>Study Sessions</h2>
                        <div className="big-calendar-wrapper">
                            <Calendar
                                localizer={localizer}
                                events={[...sessions, ...(previewSession ? [previewSession] : [])]}
                                startAccessor="start"
                                endAccessor="end"
                                style={{ height: 500 }}
                                selectable
                                onSelectSlot={handleSelectSlot}
                                onSelectEvent={handleSelectEvent}
                                eventPropGetter={eventStyleGetter}
                                dayPropGetter={dayPropGetter}
                                slotPropGetter={slotPropGetter}
                                components={{
                                    timeSlotWrapper: TimeSlotWrapper,
                                    event: EventComponent,
                                }}
                                views={["month", "week", "day", "agenda"]}
                                defaultView="month"
                                min={new Date()}
                                step={15}
                                timeslots={4}
                                date={currentDate}
                                onNavigate={setCurrentDate}
                                view={view}
                                onView={handleViewChange}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal for editing sessions */}
            {showModal && isCompleting && selectedSession && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Edit Study Session: {selectedSession.title}</h2>

                        <div className="date-picker-group">
                            <label>Start Time</label>
                            <DatePicker
                                selected={startDate}
                                onChange={(date) => {
                                    setStartDate(date);
                                    if (!endDate || date >= endDate) {
                                        const newEnd = new Date(date);
                                        newEnd.setHours(newEnd.getHours() + 1);
                                        setEndDate(newEnd);
                                        }
                                    }}
                                showTimeSelect
                                timeFormat="HH:mm"
                                timeIntervals={15}
                                dateFormat="MMMM d, yyyy h:mm aa"
                                minDate={new Date()}
                                filterTime={(time) => {
                                    const now = new Date();
                                    if (time.toDateString() === now.toDateString()){
                                        return time > now;
                                    }
                                        return true;
                                    }}
                                className="date-picker-input"
                                disabled={loading}
                            />
                        </div>
                        {/* End Date */}
                                    <div className="date-picker-group">
                                        <label>End Time</label>
                                        <DatePicker
                                            selected={endDate}
                                            onChange={(date) => setEndDate(date)}
                                            showTimeSelect
                                            timeFormat="HH:mm"
                                            timeIntervals={15}
                                            dateFormat="MMMM d, yyyy h:mm aa"
                                            placeholderText="Select end time"
                                            minDate={startDate || new Date()}
                                            filterTime={(time) =>{
                                            const now = new Date();
                                            if (startDate && time.toDateString() === startDate.toDateString()){
                                                return time > startDate;
                                            }
                                            if (time.toDateString() === now.toDateString()){
                                                return time > now;
                                            }
                                            
                                            return true;
                                        }}
                                            className="date-picker-input"
                                        />
                                    </div>                     

                        <div className="modal-buttons">
                            <button
                                onClick={updateSession}
                                disabled={!endDate || loading}
                                className="complete-btn"
                            >
                                {loading ? "Saving..." : "Edit Session"}
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteSession(selectedSession.id)}
                                disabled={loading}
                            >
                                Delete
                            </button>

                            <button
                                className="cancel-btn"
                                onClick={closeModal}
                                disabled={loading}
                            >
                                Cancel
                            </button>
                        </div>

                        {errorMessage && <div className="error-message">{errorMessage}</div>}
                    </div>
                </div>
            )}
        </>
    );
}

export default Schedule;