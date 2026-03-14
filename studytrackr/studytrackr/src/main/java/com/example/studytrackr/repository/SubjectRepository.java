package com.example.studytrackr.repository;

import com.example.studytrackr.model.Subject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
    // Gives us save(), findAll(), findById(), deleteById() automatically

    boolean existsByUserIdAndName(Long userID, String subjectName);
    int countByUserIdAndDeletedFalse(Long userID);
    List<Subject> findAllByUserId(Long userID);
}
