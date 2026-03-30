package com.example.studytrackr.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
public class EventRequestDTO {

    private Long subjectId;
    private Instant startTime;
    private Instant endTime;
    private boolean priority;

}
