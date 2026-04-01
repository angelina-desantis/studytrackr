package com.example.studytrackr.repository;

import com.example.studytrackr.model.StudySession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.Instant;
import java.util.List;

public interface SessionRepository extends JpaRepository<StudySession, Long> {
    // Gives us save(), findAll(), findById(), deleteById() automatically

    List<StudySession> findAllByUserId(Long userID);

    @Query("SELECT DISTINCT s.subjectName FROM StudySession s WHERE s.user.id = :userId")
    List<String> findDistinctSubjectNames(Long userId);

    @Query("""
        SELECT SUM(s.activeDuration)
        FROM StudySession s
        WHERE s.dateTime.startTime >= :start
        AND s.dateTime.endTime <= :end
        AND s.user.id = :userId
        AND s.subjectName = :subjectName
""")
    Long sumActiveDurationWithinWindow(Instant start, Instant end, Long userId, String subjectName);


}
