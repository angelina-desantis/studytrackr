package com.example.studytrackr.dto;

import java.time.Instant;

public class SessionEndDTO {

    private Instant endTime;
    private long activeDuration;
    private String sessionNotes;
    private int energyLevel;
    private int focusLevel;
    private String reflectionNotes;

    public Instant getEndTime() {
        return endTime;
    }

    public void setEndTime(Instant endTime) {
        this.endTime = endTime;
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

    public int getEnergyLevel() {
        return energyLevel;
    }

    public void setEnergyLevel(int energyLevel) {
        this.energyLevel = energyLevel;
    }

    public int getFocusLevel() {
        return focusLevel;
    }

    public void setFocusLevel(int focusLevel) {
        this.focusLevel = focusLevel;
    }

    public String getReflectionNotes() {
        return reflectionNotes;
    }

    public void setReflectionNotes(String reflectionNotes) {
        this.reflectionNotes = reflectionNotes;
    }
}
