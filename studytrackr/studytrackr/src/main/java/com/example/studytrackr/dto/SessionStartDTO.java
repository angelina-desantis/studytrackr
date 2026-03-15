package com.example.studytrackr.dto;

import java.time.Instant;
public class SessionStartDTO {

    private Instant startTime;
    private Long subjectID;

    public Instant getStartTime() {
        return startTime;
    }

    public void setStartTime(Instant startTime) {
        this.startTime = startTime;
    }

    public Long getSubjectID() {
        return subjectID;
    }

    public void setSubjectID(Long subjectID) {
        this.subjectID = subjectID;
    }
}
