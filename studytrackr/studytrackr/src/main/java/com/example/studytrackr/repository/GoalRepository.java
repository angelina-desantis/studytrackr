package com.example.studytrackr.repository;

import com.example.studytrackr.model.StudyGoal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GoalRepository extends JpaRepository<StudyGoal, Long> {

    List<StudyGoal> findAllByUserId(Long userId);
}
