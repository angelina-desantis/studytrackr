import { useState, useEffect, useCallback } from "react";
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import DatePicker from 'react-datepicker'
import NavigationBar from "../components/NavigationBar";
import { format, parse, startOfWeek, getDay, isBefore, startOfDay, isSameDay, isWithinInterval } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-datepicker/dist/react-datepicker.css";
import './styles/Schedule.css';

const API_URL = 'http://localhost:8080/api';

const fetchWithAuth = async (url, options = {}) => {
    const token = localStorage.getItem('token');
    
    const defaultHeaders = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers
    };

    const response = await fetch(url, {
        ...options,
        headers: defaultHeaders
    });

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || `HTTP error! status: ${response.status}`);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return await response.json();
    }
    
    return null;
};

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

function Schedule(){
    const [currentDate, setCurrentDate] = useState(new Date());
    const [view, setView] = useState('month');
    const [subjects, setSubjects] = useState([]);
    const [selectedSubjectId, setSelectedSubjectId] = useState(null);
    const [events, setEvents] = useState([]);
    const [previewEvent, setPreviewEvent] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [startDate, setStartDate] = useState(null);  
    const [endDate, setEndDate] = useState(null);  
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [isCompleting, setIsCompleting] = useState(false);
    const isSelecting = previewEvent !== null;

    useEffect(() => {
        fetchEvents();
        fetchSubjects();
    }, []);


    useEffect(() => {
        if (selectedEvent && showModal && isCompleting) {
            const start = selectedEvent.dateTime?.startTime
                ? new Date(selectedEvent.dateTime.startTime)
                : null;

            const end = selectedEvent.dateTime?.endTime
                ? new Date(selectedEvent.dateTime.endTime)
                : null;

            if (start) setStartDate(start);
            if (end) setEndDate(end);
        }
    }, [selectedEvent, showModal, isCompleting]);


    const fetchSubjects = async () => {
        try {
            const data = await fetchWithAuth(`${API_URL}/subjects/get`);
            console.log("Fetched subjects:", data);
            // Filter out deleted subjects
            const activeSubjects = data.filter(s => !s.deleted);
            setSubjects(activeSubjects);
        } catch (error) {
            console.error("Error fetching subjects:", error);
            setErrorMessage("Failed to load subjects. Please try again.");
        }
    };

    // Fetch events
    const fetchEvents = async () => {
        setLoading(true);
        try {
            const data = await fetchWithAuth(`${API_URL}/events/get`);
            console.log("Fetched events:", data);

            // Convert EventResponseDTO → calendar event format
            const formattedEvents = data.map(event => {
                const start = new Date(event.dateTime.startTime);
                const end = new Date(event.dateTime.endTime);

                return {
                    id: event.eventId,
                    title: event.subjectName,
                    start,
                    end,
                    raw: event   // keep original for editing
                };
            });

            setEvents(formattedEvents);
            setErrorMessage("");
        } catch (error) {
            console.error("Error fetching events:", error);
            setErrorMessage("Failed to load events. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Create new event
    const createEvent = async () => {
        if (!selectedSubjectId || !startDate || !endDate) {
            setErrorMessage("Please select a subject and valid start/end times");
            return;
        }

        setLoading(true);
        try {
            const eventDTO = {
                subjectId: parseInt(selectedSubjectId),
                startTime: startDate.toISOString(),
                endTime: endDate.toISOString()
            };

            console.log("Creating event with DTO:", eventDTO);

            const data = await fetchWithAuth(`${API_URL}/events/create`, {
                method: 'POST',
                body: JSON.stringify(eventDTO)
            });

            console.log("Event created successfully:", data);

            // Reset form
            setSelectedSubjectId(null);
            setStartDate(null);
            setEndDate(null);
            setPreviewEvent(null);

            // Refresh events
            await fetchEvents();
            setErrorMessage("");
        } catch (error) {
            console.error("Error creating event:", error);
            setErrorMessage(error.message || "Failed to create event");
        } finally {
            setLoading(false);
        }
    };


    // Update event
    const updateEvent = async () => {
        if (!selectedEvent || !startDate || !endDate) {
            setErrorMessage("Please select start and end time");
            return;
        }

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
            setErrorMessage("Invalid date values");
            return;
        }

        if (endDate <= startDate) {
            setErrorMessage("End time must be after start time");
            return;
        }

        setLoading(true);

        try {
            const updateDTO = {
                subjectId: selectedEvent.raw.subjectId,  // keep same subject
                startTime: startDate.toISOString(),
                endTime: endDate.toISOString()
            };

            console.log("Updating event with DTO:", updateDTO);

            const data = await fetchWithAuth(`${API_URL}/events/update/${selectedEvent.id}`, {
                method: 'PUT',
                body: JSON.stringify(updateDTO)
            });

            console.log("Event updated:", data);

            await fetchEvents();
            closeModal();
            setErrorMessage("");

        } catch (error) {
            console.error("Error updating event:", error);
            setErrorMessage(error.message || "Failed to update event");
        } finally {
            setLoading(false);
        }
    };


    const deleteSession = async (eventId) => {
        if (!eventId) {
            setErrorMessage("Cannot delete: Event ID not found");
            return;
        }
        
        if (!window.confirm("Are you sure you want to delete this event?")) return;
        
        try {
            console.log("Deleting event with ID:", eventId);
            await fetchWithAuth(`${API_URL}/events/delete/${eventId}`, {
                method: 'DELETE'
            });
            await fetchEvents();
            closeModal();
        } catch (error) {
            console.error("Delete error:", error);
            setErrorMessage(error.message || "Failed to delete event");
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
        
        // Find subject to get its color
        const subject = subjects.find(s => s.subjectName === event.title);
        const subjectColor = subject ? getSubjectMeta(subject.id).color : '#007bff';
        
        let backgroundColor = subjectColor;
        if (isPast) backgroundColor = '#6c757d';
        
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
            </div>
        );
    }, [subjects]);

    const closeModal = () => {
        setShowModal(false);
        setSelectedEvent(null);
        setStartDate(null);
        setEndDate(null);
        setErrorMessage("");
        setIsCompleting(false);
    };

    const handleViewChange = (newView) => {
        setView(newView);
    };


    const handleSelectSlot = useCallback(({ start, end }) => {
        if (!start) return;

        // Require subject selection
        if (!selectedSubjectId) {
            setErrorMessage("Please select a subject before scheduling an event.");
            return;
        }

        // Prevent past selections
        if (isPastDate(start)) {
            setErrorMessage("Cannot select past dates or times!");
            return;
        }

        // Require at least one subject
        if (subjects.length === 0) {
            setErrorMessage("Please create a subject first before starting an event!");
            return;
        }

        // Normalize start and end
        let finalStart = new Date(start);
        let finalEnd = end ? new Date(end) : null;

        // If user clicked instead of dragging, default to 1 hour
        if (!finalEnd || finalStart.getTime() === finalEnd.getTime()) {
            finalEnd = new Date(finalStart);
            finalEnd.setHours(finalEnd.getHours() + 1);
        }

        // Clear any previously selected event
        setSelectedEvent(null);

        // Set form fields
        setStartDate(finalStart);
        setEndDate(finalEnd);

        // Create preview event
        setPreviewEvent({
            id: "preview",
            title: "New Event",
            subjectId: selectedSubjectId,
            start: finalStart,
            end: finalEnd
        });

        // Scroll to the form
        document.querySelector('.event-creator-section')?.scrollIntoView({ behavior: 'smooth' });

    }, [subjects.length, selectedSubjectId]);






    const handleSelectEvent = useCallback((event) => {
        if (!event || !event.start) return;

        if (isPastDate(event.start)) {
            alert("Cannot modify past events!");
            return;
        }

        console.log("Selected event:", event);

        // Clear preview
        setPreviewEvent(null);

        // Set selected event
        setSelectedEvent(event);

        // Load event times into the form
        setStartDate(new Date(event.start));
        setEndDate(new Date(event.end));

        // Open modal for editing
        setShowModal(true);
        setIsCompleting(false);

    }, []);


    const eventStyleGetter = (event) => {
        if (!event || !event.start) return { style: {} };

        const isPast = isPastDate(event.start);

        // Find subject to get its color
        const subject = subjects.find(s => s.subjectName === event.title);
        const subjectColor = subject ? getSubjectMeta(subject.id).color : '#007bff';

        let backgroundColor = subjectColor;
        if (isPast) backgroundColor = '#6c757d';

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
                                        }}
                                        className="date-picker-input"
                                        disabled={loading}
                                    >
                                        <option value="">Select a subject</option>
                                        {subjects.map(subject => {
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
                                        onClick={createEvent}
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
                                events={[...events, ...(previewEvent ? [previewEvent] : [])]}
                                startAccessor="start"
                                endAccessor="end"
                                style={{ height: 500 }}

                                selectable={true} 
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
                                defaultView="week" 
                                step={30} 
                                timeslots={2} 

                                date={currentDate}
                                onNavigate={setCurrentDate}

                                view={view}
                                onView={handleViewChange}

                                selectRange={true} 
/>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal for editing sessions */}
            {showModal && selectedEvent && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Edit Scheduled Session: {selectedEvent.title}</h2>

                        <div className="date-picker-group">
                            <label>Start Time</label>
                            <DatePicker
                                selected={startDate}
                                onChange={(date) => {
                                    setStartDate(date);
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
                                filterTime={(time) => {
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
                                onClick={updateEvent}
                                disabled={!endDate || loading}
                                className="complete-btn"
                            >
                                {loading ? "Saving..." : "Save Changes"}
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteSession(selectedEvent.id)}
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