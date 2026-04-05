import { useState, useEffect, useCallback } from "react";
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import DatePicker from 'react-datepicker'
import NavigationBar from "../components/NavigationBar";
import { format, parse, startOfWeek, getDay, isBefore, startOfDay, isSameDay} from "date-fns";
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
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [startDate, setStartDate] = useState(null);  
    const [endDate, setEndDate] = useState(null);  
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false); 
    const [selectedSession, setSelectedSession] = useState(null);
    const [previewSession, setPreviewSession] = useState(null);
    const [isCompleting, setIsCompleting] = useState(false);
    const [isPriority, setIsPriority] = useState(false);
    const [modalIsPriority, setModalIsPriority] = useState(false);

    const [modalStartDate, setModalStartDate] = useState(null);
    const [modalEndDate, setModalEndDate] = useState(null);
    const [modalSubjectId, setModalSubjectId] = useState(null);

    //States for create modal
    const [createSubjectId, setCreateSubjectId] = useState(null);
    const [createStartDate, setCreateStartDate] = useState(null);
    const [createEndDate, setCreateEndDate] = useState(null);
    const [createIsPriority, setCreateIsPriority] = useState(false);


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
                    priority: event.priority,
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

    const displayEvents = previewSession ? [...events, previewSession]: events;

        const createEventFromModal = async () => {
        if (!createSubjectId || !createStartDate || !createEndDate || !isSameDay(createStartDate, createEndDate)) {
            setErrorMessage("Please select a subject and valid start/end times");
            return;
        }
        if (isNaN(createStartDate.getTime()) || isNaN(createEndDate.getTime())){
            setErrorMessage("Invalid date values");
            return;
        }

        if (createStartDate >= createEndDate){
            setErrorMessage("End time must be after start time");
            return;
        }

        setLoading(true);
        try {
            const eventDTO = {
                subjectId: parseInt(createSubjectId),
                startTime: createStartDate.toISOString(),
                endTime: createEndDate.toISOString(),
                priority: createIsPriority
            };

            console.log("Creating event with DTO:", eventDTO);

            const data = await fetchWithAuth(`${API_URL}/events/create`, {
                method: 'POST',
                body: JSON.stringify(eventDTO)
            });

            console.log("Event created successfully:", data);

            closeCreateModal();
            await fetchEvents();
            setErrorMessage("");
        } catch (error) {
            console.error("Error creating event:", error);
            setErrorMessage(error.message || "Failed to create event");
        } finally {
            setLoading(false);
        }
    };

        const slotPropGetter = (date) => {
        const now = new Date();

        if (date < now) {
            return {
                style: {
                    backgroundColor: "#f3f3f3",
                    color: "#999",
                    pointerEvents: "none",
                    opacity: 0.6
                }
            };
        }

        return {};
    };

    const dayPropGetter = (date) => {
        const now = new Date();

        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const cellDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

        if (cellDate < today) {
            return {
                className: "past-date"
            };
        }

        return {};
    };

    // Create new event from sidebar
    const createEvent = async () => {
        if (!selectedSubjectId || !startDate || !endDate || !isSameDay(startDate, endDate)) {
            setErrorMessage("Please select a subject and valid start/end times");
            return;
        }
        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())){
            setErrorMessage("Invalid date values");
            return;
        }
        if(hasOverlap(startDate, endDate)){
            setErrorMessage("This session overlaps with an existing session!")
            return;
        }

        if (startDate >= endDate){
            setErrorMessage("End time must be after start time");
            return;
        }

        setLoading(true);
        try {
            const startISO = startDate.toISOString();
            const endISO = endDate.toISOString();
            
            const eventDTO = {
                subjectId: parseInt(selectedSubjectId),
                startTime: startDate.toISOString(),
                endTime: endDate.toISOString(),
                priority: isPriority
            };

            console.log("Creating event with DTO:", eventDTO);
            console.log("Start date:", startDate.toString());
            console.log("End date:", endDate.toString());

            const data = await fetchWithAuth(`${API_URL}/events/create`, {
                method: 'POST',
                body: JSON.stringify(eventDTO)
            });

            console.log("Event created successfully:", data);

            // Reset form
            setSelectedSubjectId(null);
            setStartDate(null);
            setEndDate(null);
            setIsPriority(false);
            setPreviewSession(null);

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
        if (!selectedEvent || !modalStartDate || !modalEndDate) {
            setErrorMessage("Please select start and end time");
            return;
        }

        if(!modalSubjectId){
            setErrorMessage("Please select a subject");
            return;
        }

        if (isNaN(modalStartDate.getTime()) || isNaN(modalEndDate.getTime())) {
            setErrorMessage("Invalid date values");
            return;
        }

        if (modalEndDate <= modalStartDate) {
            setErrorMessage("End time must be after start time");
            return;
        }

        // Check for overlap with other events
        if (hasOverlap(modalStartDate, modalEndDate, selectedEvent.id)) {
            setErrorMessage("Cannot update: This time slot overlaps with an existing session");
            return;
        }

        setLoading(true);

        try {
            const requestDTO = {
                subjectId: parseInt(modalSubjectId),
                startTime: modalStartDate.toISOString(),
                endTime: modalEndDate.toISOString(),
                priority: modalIsPriority
            };

            console.log("Updating event with DTO:", requestDTO);

            const data = await fetchWithAuth(`${API_URL}/events/update/${selectedEvent.id}`, {
                method: 'PUT',
                body: JSON.stringify(requestDTO)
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
        const now = new Date();
        return date < now;
    };
     const hasOverlap = (newStart, newEnd, ignoreEventId = null) => {
        return events.some(event => {
        // Ignore the event being edited
        if (ignoreEventId && event.id === ignoreEventId) return false;

        const existingStart = new Date(event.start);
        const existingEnd = new Date(event.end);
        return newStart < existingEnd && newEnd > existingStart;
        });
    };  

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
                {event.priority && !isPast &&(
                    <span style = {{
                        marginLeft:'4px',
                        fontSize: '15px',
                        color: '#FFD700',
                        textShadow: '0 0 2px rgba(0,0,0,0.5)'
                    }}>
                        ⭐
                    </span>
                    )}
            </div>
        );
    }, [subjects]);

    const closeModal = () => {
        setShowModal(false);
        setSelectedEvent(null);
        setStartDate(null);
        setEndDate(null);
        setModalSubjectId(null);
        setErrorMessage("");
        setIsCompleting(false);
        setModalIsPriority(false);
    };

    const closeCreateModal = () => {
        setShowCreateModal(false);
        setCreateSubjectId(null);
        setCreateStartDate(null);
        setCreateEndDate(null);
        setCreateIsPriority(false);
        setPreviewSession(null);
        setErrorMessage("");
    };

    const handleViewChange = (newView) => {
        setView(newView);
    };

    const handleSelecting =({start, end}) => {
        const now = new Date();
            return start >= now;
    };


    const handleSelectSlot = useCallback(({ start, end }) => {
        if (!start || !end) return;
        
        if (isPastDate(start)) {
            alert("Cannot select past dates or times!");
            return;
        }
        let finalEnd = end;
        
        if (hasOverlap(start, finalEnd)) {
            alert("Cannot create overlapping session!");
            return;
        }
        
        // Check if user has any subjects
        if (subjects.length === 0) {
            alert("Please create a subject first before starting a session!");
            return;
        }
    
        if (start.getTime() === end.getTime()){
            finalEnd = new Date(start);
            finalEnd.setHours(finalEnd.getHours() + 1);
        }
        
        // Set the start and end dates from the drag selection
        setCreateStartDate(start);
        setCreateEndDate(finalEnd);
        setShowCreateModal(true);
    
        // Create preview session to show on calendar
        setPreviewSession({
            id: "preview",
            title: "New Session",
            start: start,
            end: finalEnd,
            priority: false
        });
        
        // Scroll to the form
        document.querySelector('.event-creator-section')?.scrollIntoView({ behavior: 'smooth' });
    }, [subjects, events, isPastDate, hasOverlap, view]);

    
    const handleSelectEvent = useCallback((event) => {
        if (!event || !event.start) return;

        if (isPastDate(event.start)) {
            alert("Cannot modify past events!");
            return;
        }

        console.log("Selected event:", event);

        // Set selected event
        setSelectedEvent(event);

        // Load event times into the form
        setModalStartDate(new Date(event.start));
        setModalEndDate(new Date(event.end));
        setModalSubjectId(event.raw.subjectId);
        setModalIsPriority(event.priority || false);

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

                                                if (!endDate || !isSameDay(date, endDate)) {
                                                    const newEnd = new Date(date);
                                                    newEnd.setHours(date.getHours() + 1); // default 1-hour session
                                                    setEndDate(newEnd);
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
                                                    onChange={(date) => {
                                                        // Prevent selecting a different day
                                                        if (!isSameDay(date, startDate)) {
                                                            const corrected = new Date(startDate);
                                                            corrected.setHours(date.getHours());
                                                            corrected.setMinutes(date.getMinutes());
                                                            setEndDate(corrected);
                                                        } else {
                                                            setEndDate(date);
                                                        }
                                                    }}
                                            showTimeSelect
                                            timeFormat="HH:mm"
                                            timeIntervals={15}
                                            dateFormat="MMMM d, yyyy h:mm aa"
                                            placeholderText="Select end time"
                                            
                                            includeDates={startDate ? [startDate] : []}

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
                                    {/* Priority Checkbox */}
                                    <div className="priority-check-group">
                                        <label className="priority-label">
                                            <input
                                                type="checkbox"
                                                checked={isPriority}
                                                onChange={(e) => setIsPriority(e.target.checked)}
                                                disabled={loading}
                                                className="priority-checkbox"
                                            />
                                            <span>Mark as Priority</span>
                                        </label>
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
                        <h2>Scheduled Sessions</h2>
                        <div className="big-calendar-wrapper">
                            <Calendar
                                localizer={localizer}
                                events={displayEvents}
                                startAccessor="start"
                                endAccessor="end"
                                style={{ height: 500 }}
                                selectable={view !== 'month'} 
                                onSelectSlot={handleSelectSlot}
                                onSelectEvent={handleSelectEvent}
                                onSelecting={handleSelecting}
                                slotPropGetter={slotPropGetter}  
                                dayPropGetter={dayPropGetter}    

                                eventPropGetter={eventStyleGetter}

                                components={{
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

                                selectRange={false} 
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
                        {/* Subject Selection */}
                        <div className = "date-picker-group">
                            <label>Subject</label>
                            <select
                                value={modalSubjectId || ""}
                                onChange={(e) => setModalSubjectId(e.target.value)}
                                className="date-picker-input"
                                disabled={loading}
                            >         
                            <option value="">Select a Subject</option>
                                {subjects.map(subject => (
                                    <option key={subject.id} value={subject.id}>
                                        {subject.subjectName}
                                    </option>
                                ))}
                            </select>                                                                   
                        </div>

                        <div className="date-picker-group">
                            <label>Start Time</label>
                            <DatePicker
                                selected={modalStartDate}
                                onChange={(date) => {
                                    setModalStartDate(date);

                                    if (!modalEndDate || !isSameDay(date, modalEndDate)) {
                                        const newEnd = new Date(date)
                                        newEnd.setHours(date.getHours() + 1)
                                        setModalEndDate(newEnd)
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
                                selected={modalEndDate}
                                onChange={(date) => {
                                    if (!isSameDay(date, modalStartDate)) {
                                        const corrected = new Date(modalStartDate);
                                        corrected.setHours(date.getHours());
                                        corrected.setMinutes(date.getMinutes());
                                        setModalEndDate(corrected);
                                    } else {
                                        setModalEndDate(date);
                                    }
                                } }
                                showTimeSelect
                                timeFormat="HH:mm"
                                timeIntervals={15}
                                dateFormat="MMMM d, yyyy h:mm aa"
                                placeholderText="Select end time"

                                includeDates={[modalStartDate]}

                                filterTime={(time) => {
                                    const now = new Date();
                                    if (modalStartDate && time.toDateString() === modalStartDate.toDateString()){
                                        return time > modalStartDate;
                                    }
                                    if (time.toDateString() === now.toDateString()){
                                        return time > now;
                                    }
                                    return true;
                                }}
                                className="date-picker-input"
                            />
                        </div>

                        {/*Priority Toggle*/} 
                        <div className="priority-checkbox-group modal-priority">
                            <label className="priority-label">
                                <input
                                    type="checkbox"
                                    checked={modalIsPriority}
                                    onChange={(e) => setModalIsPriority(e.target.checked)}
                                    disabled={loading}
                                    className="priority-checkbox"
                                />
                                <span>Mark as Priority</span>   
                                </label>     
                            </div>               

                        <div className="modal-buttons">
                            <button
                                onClick={updateEvent}
                                disabled={!modalEndDate || loading}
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
                        {/* Create Modal */}
            {showCreateModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Schedule New Study Session</h2>
                        
                        <div className="date-picker-group">
                            <label>Subject</label>
                            <select
                                value={createSubjectId || ""}
                                onChange={(e) => setCreateSubjectId(e.target.value)}
                                className="date-picker-input"
                                disabled={loading}
                            >
                                <option value="">Select a subject</option>
                                {subjects.map(subject => (
                                    <option key={subject.id} value={subject.id}>
                                        {subject.subjectName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="date-picker-group">
                            <label>Start Time</label>
                            <DatePicker
                                selected={createStartDate}
                                onChange={(date) => {
                                    setCreateStartDate(date);
                                    if (!createEndDate || !isSameDay(date, createEndDate)) {
                                        const newEnd = new Date(date);
                                        newEnd.setHours(date.getHours() + 1);
                                        setCreateEndDate(newEnd);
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

                        <div className="date-picker-group">
                            <label>End Time</label>
                            <DatePicker
                                selected={createEndDate}
                                onChange={(date) => {
                                    if (!isSameDay(date, createStartDate)) {
                                        const corrected = new Date(createStartDate);
                                        corrected.setHours(date.getHours());
                                        corrected.setMinutes(date.getMinutes());
                                        setCreateEndDate(corrected);
                                    } else {
                                        setCreateEndDate(date);
                                    }
                                }}
                                showTimeSelect
                                timeFormat="HH:mm"
                                timeIntervals={15}
                                dateFormat="MMMM d, yyyy h:mm aa"
                                placeholderText="Select end time"
                                includeDates={createStartDate ? [createStartDate] : []}
                                filterTime={(time) => {
                                    const now = new Date();
                                    if (createStartDate && time.toDateString() === createStartDate.toDateString()){
                                        return time > createStartDate;
                                    }
                                    if (time.toDateString() === now.toDateString()){
                                        return time > now;
                                    }
                                    return true;
                                }}
                                className="date-picker-input"
                            />
                        </div>

                        <div className="priority-checkbox-group modal-priority">
                            <label className="priority-label">
                                <input
                                    type="checkbox"
                                    checked={createIsPriority}
                                    onChange={(e) => setCreateIsPriority(e.target.checked)}
                                    disabled={loading}
                                    className="priority-checkbox"
                                />
                                <span>Mark as Priority Session ⭐</span>   
                            </label>     
                        </div>                

                        <div className="modal-buttons">
                            <button
                                onClick={createEventFromModal}
                                disabled={!createSubjectId || !createStartDate || loading}
                                className="complete-btn"
                            >
                                {loading ? "Creating..." : "Create Session"}
                            </button>

                            <button
                                className="cancel-btn"
                                onClick={closeCreateModal}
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