package com.example.studytrackr.dto;

import com.example.studytrackr.model.Time;
import lombok.Getter;
import lombok.Setter;

public class EventResponseDTO {

    private Long eventId;
    private Long subjectId;
    private String subjectName;
    private Time dateTime;
    private boolean priority;

    public EventResponseDTO(Long eventId, Long subjectId, String subjectName, Time dateTime, boolean priority) {
        this.eventId = eventId;
        this.subjectId = subjectId;
        this.subjectName = subjectName;
        this.dateTime = dateTime;
        this.priority = priority;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }

    public Long getSubjectId() {
        return subjectId;
    }

    public void setSubjectId(Long subjectId) {
        this.subjectId = subjectId;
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

    public boolean isPriority() {
        return priority;
    }

    public void setPriority(boolean priority) {
        this.priority = priority;
    }
}
