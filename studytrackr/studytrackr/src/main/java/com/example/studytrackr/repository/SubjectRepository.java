package com.example.studytrackr.repository;

import com.example.studytrackr.model.Subject;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
    // Gives us save(), findAll(), findById(), deleteById() automatically
	
	
}
