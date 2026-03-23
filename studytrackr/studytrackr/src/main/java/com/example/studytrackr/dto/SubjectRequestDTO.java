package com.example.studytrackr.dto;

/*
A DTO for accepting the subject name the user wants to create from the frontend
 */
public class SubjectRequestDTO {

    private String subjectName;

    public String getSubjectName() {
        return subjectName;
    }

    public void setSubjectName(String subjectName) {
        this.subjectName = subjectName;
    }
}
