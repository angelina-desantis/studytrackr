package com.example.studytrackr.repository;

import com.example.studytrackr.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/*
This repository provides us with the necessary methods for finding users by their email,
and additional methods for finding users by the ID from the JpaRepository.
 */
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
    Boolean existsByEmail(String email);

}

