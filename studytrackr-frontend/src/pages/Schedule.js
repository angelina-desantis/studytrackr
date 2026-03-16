import { useState, useEffect, useCallback } from "react";
import { Calendar , dateFnsLocalizer } from 'react-big-calendar';
import DatePicker from 'react-datepicker'
import NavigationBar from "../components/NavigationBar";
import { format, parse, startOfWeek, getDay } from  "date-fns";
import enUS  from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-datepicker/dist/react-datepicker.css";
import './styles/Schedule.css';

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
    const [events, setEvents] = useState([]);
    const [newEvent, setNewEvent] = useState({
        title: "",
        start: null,
        end: null,
    });


    const handleSelectSlot = useCallback(({start, end}) => {
        //Display popout of scheduled sessions instead of prompting for new session
        /*const title = window.prompt("Session title");
        if (title){
            const newEvent = {
                id: Date.now(),
                title,
                start,
                end,
            };
            setEvents(prevEvents => [...prevEvents, newEvent]);
        }*/
    }, []);

    const setStartDate = (null); //Implement later
    const startdate = (null);

    const handleSelectSession = useCallback((event) => {
        /*if (window.confirm('Delete event: "${event.title}"?')){
           setEvents(prevEvents => prevEvents.filter(e => e.id !== event/id)); 
        }*/
    }, {});

    return (
    <>
        <NavigationBar/>
        <div className="schedule-container">

            <div className="split-layout">
                <div className="event-creater-section">
                    <h2>Create new Session:</h2>

                    <div className="event-form">
                        <input
                            type="text"
                            placeholder="Subject"
                            value={newEvent.title}
                            onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}

                            className="event-title-input"
                        />
                        <div className="date-picker-group">
                            <DatePicker
                                selected={startdate} onChange={(date) => setStartDate(date)}
                                onSelect={handleSelectSession}
                                //onChangeRaw={(date) => setNewEvent({ ...newEvent, end: date})}
                                showTimeSelect
                                timeFormat="HH:mm"
                                timeIntervals={15}
                                dateFormat="MMMM d, yyyy h:mm aa"
                                placeholderText="Select a time"
                                minDate={newEvent.start || new Date()}
                                className="date-picker-input"
                            />
                        </div>
                    </div>         
                </div>
                { /*Calendar Section*/}
                <div className="calendar-section">
                    <h2>Upcoming Sessions</h2>
                    <div className="big-calendar-wrapper">
                        <Calendar
                            localizer={localizer}
                            events={events}
                            startAccessor="start"
                            endAccessor="end"
                            style={{ height: 500}}
                            selectable
                            onSelectSlot={handleSelectSlot}
                            //onSelectEvent={handleSelectEvent}
                            //eventPropGetter={eventStyleGetter}
                            views={["month", "week", "day", "agenda"]}
                            defaultView="month"
                            min={new Date()}
                            step={15}
                            timeslots={4} 
                        />

                    </div>

                </div>
            </div>
        </div>
    </>
    );
}


export default Schedule;