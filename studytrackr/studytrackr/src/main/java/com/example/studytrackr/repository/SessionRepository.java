package com.example.studytrackr.repository;

import com.example.studytrackr.model.StudySession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SessionRepository extends JpaRepository<StudySession, Long> {
    // Gives us save(), findAll(), findById(), deleteById() automatically

    List<StudySession> findAllByUserId(Long userID);

}
