package com.example.studytrackr.dto;

import com.example.studytrackr.model.Time;

public class EventResponseDTO {

    private Long eventId;
    private String subjectName;
    private Time dateTime;

    public EventResponseDTO(Long eventId, String subjectName, Time dateTime) {
        this.eventId = eventId;
        this.subjectName = subjectName;
        this.dateTime = dateTime;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }

    public String getSubjectName() {
        return subjectName;
    }

    public void setSubjectName(String subjectName) {
        this.subjectName = subjectName;
    }

    public Time getDateTime() {
        return dateTime;
    }

    public void setDateTime(Time dateTime) {
        this.dateTime = dateTime;
    }
}
