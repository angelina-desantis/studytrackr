package com.example.studytrackr.dto;

public class SubjectResponseDTO {

    private Long id;
    private String subjectName;
    private boolean deleted;

    public SubjectResponseDTO(Long id, String subjectName, boolean deleted) {
        this.id = id;
        this.subjectName = subjectName;
        this.deleted = deleted;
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

    public boolean isDeleted() {
        return deleted;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }
}
