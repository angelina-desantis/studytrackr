package com.example.studytrackr.dto;

import com.example.studytrackr.model.Reflection;
import com.example.studytrackr.model.Time;

public class SessionResponseDTO {

    private Long id;
    private Long subjectID;
    private long activeDuration;
    private Time dateTime;
    private Reflection reflection;
    private String sessionNotes;

    public SessionResponseDTO(Long id, Long subjectID, Time dateTime) {
        this.id = id;
        this.subjectID = subjectID;
        this.dateTime = dateTime;
    }

    public SessionResponseDTO(Long id, Long subjectID, long activeDuration, Time dateTime, Reflection reflection, String sessionNotes) {
        this.id = id;
        this.subjectID = subjectID;
        this.activeDuration = activeDuration;
        this.dateTime = dateTime;
        this.reflection = reflection;
        this.sessionNotes = sessionNotes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getSubjectID() {
        return subjectID;
    }

    public void setSubjectID(Long subjectID) {
        this.subjectID = subjectID;
    }

    public long getActiveDuration() {
        return activeDuration;
    }

    public void setActiveDuration(long activeDuration) {
        this.activeDuration = activeDuration;
    }

    public Time getDateTime() {
        return dateTime;
    }

    public void setDateTime(Time dateTime) {
        this.dateTime = dateTime;
    }

    public Reflection getReflection() {
        return reflection;
    }

    public void setReflection(Reflection reflection) {
        this.reflection = reflection;
    }

    public String getSessionNotes() {
        return sessionNotes;
    }

    public void setSessionNotes(String sessionNotes) {
        this.sessionNotes = sessionNotes;
    }
}
