package com.example.studytrackr.repository;

import com.example.studytrackr.model.StudyEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudyEventRepository extends JpaRepository<StudyEvent, Long> {

    List<StudyEvent> findAllByUserId(Long userId);
}
