package com.example.studytrackr.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GoalResponseDTO {

    private Long goalId;
    private Long subjectId;
    private long target;
    private long status;
    private String goalType;

}
