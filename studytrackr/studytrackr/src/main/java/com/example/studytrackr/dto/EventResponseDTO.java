package com.example.studytrackr.dto;

import com.example.studytrackr.model.Time;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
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
}
