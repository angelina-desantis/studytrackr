package com.example.studytrackr.repository;

import com.example.studytrackr.model.StudyGoal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface GoalRepository extends JpaRepository<StudyGoal, Long> {

    @Query("SELECT g FROM StudyGoal g JOIN FETCH g.subject WHERE g.user.id = :userId")
    List<StudyGoal> findAllByUserId(@Param("userId") Long userId);

    boolean existsByUserIdAndSubjectId(Long userId, Long subjectId);

    boolean existsByUserIdAndSubjectIdAndIdNot(Long userId, Long subjectId, Long goalId);
}
