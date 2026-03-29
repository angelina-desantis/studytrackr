package com.example.studytrackr.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
public class GoalRequestDTO {

    private Long subjectId;
    private long target;
    private String goalType;
    private Instant startTime;

}
