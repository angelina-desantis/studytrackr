package com.example.studytrackr.controller;

import com.example.studytrackr.dto.UpdateProfileDTO;
import com.example.studytrackr.model.User;
import com.example.studytrackr.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

/*
This controller handles fetching and updating user profile information
*/
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public UserController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /*
    GET /api/users/{id}
    Returns the user profile information for the given user ID
    */
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        Optional<User> user = userRepository.findById(id);
        return user.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    /*
    PUT /api/users/{id}
    Updates the user profile information for the given user ID
    Only updates password if a new one is provided
    */
    @PutMapping("/{id}")
public ResponseEntity<String> updateUser(@PathVariable Long id, @RequestBody UpdateProfileDTO updateDTO) {
    Optional<User> existing = userRepository.findById(id);

    if (existing.isEmpty()) {
        return ResponseEntity.notFound().build();
    }

    User user = existing.get();

    // Verify current password
    if (updateDTO.getCurrentPassword() == null || 
        !passwordEncoder.matches(updateDTO.getCurrentPassword(), user.getPassword())) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Current password is incorrect!");
    }

    // Update name and email
    if (updateDTO.getName() != null) {
        user.setName(updateDTO.getName());
    }
    if (updateDTO.getEmail() != null) {
        user.setEmail(updateDTO.getEmail());
    }

    // Only update password if a new one is provided
    if (updateDTO.getPassword() != null && !updateDTO.getPassword().isEmpty()) {
        user.setPassword(passwordEncoder.encode(updateDTO.getPassword()));
    }

    userRepository.save(user);
    return ResponseEntity.ok("Profile updated successfully!");
}
}