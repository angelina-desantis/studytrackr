package com.example.studytrackr.dto;

import com.example.studytrackr.model.Reflection;
import com.example.studytrackr.model.Time;

public class SessionResponseDTO {

    private Long id;
    private String subjectName;
    private long activeDuration;
    private Time dateTime;
    private Reflection reflection;
    private String sessionNotes;
    private boolean completed;

    public SessionResponseDTO(Long id, String subjectName, Time dateTime) {
        this.id = id;
        this.subjectName = subjectName;
        this.dateTime = dateTime;
    }

    public SessionResponseDTO(Long id, String subjectName, long activeDuration, Time dateTime, Reflection reflection, String sessionNotes,  boolean completed) {
        this.id = id;
        this.subjectName = subjectName;
        this.activeDuration = activeDuration;
        this.dateTime = dateTime;
        this.reflection = reflection;
        this.sessionNotes = sessionNotes;
        this.completed = completed;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSubjectName() {
        return subjectName;
    }

    public void setSubjectName(String subjectName) {
        this.subjectName = subjectName;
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
    
    public boolean isCompleted() {
    	return completed;
    }
    
    public void setCompleted(boolean completed) {
    	this.completed = completed;
    }
}