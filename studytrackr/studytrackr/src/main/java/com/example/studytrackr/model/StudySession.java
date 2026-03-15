package com.example.studytrackr.model;

import jakarta.persistence.*;

@Entity
public class StudySession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /*
    This reflects the Many Study Sessions to One User Relationship
     */
    @ManyToOne
    @JoinColumn(name = "userID")
    private User user;

    /*
    This reflects the Many Study Sessions to One Subject Relationship
     */
    @ManyToOne
    @JoinColumn(name = "subjectID")
    private Subject subject;

    @Embedded
    private Time dateTime;

    private long activeDuration;

    private String sessionNotes;

    @Embedded
    private Reflection reflection;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Subject getSubject() {
        return subject;
    }

    public void setSubject(Subject subject) {
        this.subject = subject;
    }

    public Time getDateTime() {
        return dateTime;
    }

    public void setDateTime(Time dateTime) {
        this.dateTime = dateTime;
    }

    public long getActiveDuration() {
        return activeDuration;
    }

    public void setActiveDuration(long activeDuration) {
        this.activeDuration = activeDuration;
    }

    public String getSessionNotes() {
        return sessionNotes;
    }

    public void setSessionNotes(String sessionNotes) {
        this.sessionNotes = sessionNotes;
    }

    public Reflection getReflection() {
        return reflection;
    }

    public void setReflection(Reflection reflection) {
        this.reflection = reflection;
    }
}
