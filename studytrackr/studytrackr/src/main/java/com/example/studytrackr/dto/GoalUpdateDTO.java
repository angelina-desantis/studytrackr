package com.example.studytrackr.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GoalUpdateDTO {

    private long target;
    private Long subjectId;
    private String goalType;

}
