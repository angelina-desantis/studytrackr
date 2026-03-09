package com.example.studytrackr.controller;
import com.example.studytrackr.dto.UpdateProfileResponseDTO;
import com.example.studytrackr.security.JWTGenerator;
import org.apache.coyote.Response;
import org.springframework.security.core.Authentication;


import com.example.studytrackr.dto.UpdateProfileDTO;
import com.example.studytrackr.model.User;
import com.example.studytrackr.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

/*
This controller handles fetching and updating user profile information
*/
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JWTGenerator jwtGenerator;

    @Autowired
    public UserController(UserRepository userRepository, PasswordEncoder passwordEncoder, JWTGenerator jwtGenerator) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtGenerator = jwtGenerator;
    }

    /*
    GET /api/users/me
    Returns the user profile information for the given JWT
    */
    @GetMapping("/me")
    public ResponseEntity<UpdateProfileResponseDTO> getUserById(Authentication auth) {
        String email = auth.getName();

        // Attempt to find the user
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Return the name and email to automatically display on the user profile page
        UpdateProfileResponseDTO dto = new UpdateProfileResponseDTO(user.getName(), user.getEmail());

        return ResponseEntity.ok(dto);
    }

    /*
    PUT /api/users/me
    Updates the user profile information for the given JWT
    Only updates password if a new one is provided
    */
    @PutMapping("/me")
public ResponseEntity<String> updateUser(Authentication auth, @RequestBody UpdateProfileDTO updateDTO) {
        String email = auth.getName();

        // Logged-in user extracted from the JWT
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If this user does not exist, return unauthorized status
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("User not found.");
        }

        // Ensure the updateDTO is not completely blank
        if ((updateDTO.getName() == null || updateDTO.getName().isBlank()) &&
                (updateDTO.getEmail() == null || updateDTO.getEmail().isBlank()) &&
                (updateDTO.getPassword() == null || updateDTO.getPassword().isBlank())) {
            return ResponseEntity.badRequest().body("No changes provided.");
        }

        // Verify current password
        if (updateDTO.getCurrentPassword() == null ||
                !passwordEncoder.matches(updateDTO.getCurrentPassword(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Current password is incorrect!");
        }

        // Make sure the name is not blank
        if (updateDTO.getName() != null && updateDTO.getName().isBlank()) {
            return ResponseEntity.badRequest().body("Name cannot be empty.");
        }

        // Make sure the email is not blank and that it follows the proper email format in the frontend
        if (updateDTO.getEmail() != null) {
            if (updateDTO.getEmail().isBlank()) {
                return ResponseEntity.badRequest().body("Email cannot be empty.");
            }

            if (!updateDTO.getEmail().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
                return ResponseEntity.badRequest().body("Invalid email format.");
            }
        }

        // Checking to see if a user is already associated with the given email in the updateDTO
        User existing = userRepository.findByEmail(updateDTO.getEmail())
                .orElse(null);

        if (existing != null && !existing.getId().equals(user.getId())) {
            return ResponseEntity.badRequest().body("Email is already in use by another user.");
        }

        // Make sure the password follows the regex in the frontend
        if (updateDTO.getPassword() != null && !updateDTO.getPassword().isBlank()) {
            if (!updateDTO.getPassword().matches("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%]).{8,24}$")) {
                return ResponseEntity.badRequest()
                        .body("Password does not meet requirements (8-24 chars, number, upper, lower, special (!@#$%)).");
            }
        }

        // Only update fields that actually changed compared to the original user
        boolean updated = false;

        // Log the user out if they changed their email
        boolean emailChanged = false;

        if (updateDTO.getName() != null && !updateDTO.getName().equals(user.getName())) {
            user.setName(updateDTO.getName());
            updated = true;
        }

        if (updateDTO.getPassword() != null && !updateDTO.getPassword().isBlank()) {

            // Check if new password is different from old password
            if (passwordEncoder.matches(updateDTO.getPassword(), user.getPassword())) {
                return ResponseEntity.badRequest().body("New password must be different from the current password.");
            }

            user.setPassword(passwordEncoder.encode(updateDTO.getPassword()));
            updated = true;
        }

        if (updateDTO.getEmail() != null && !updateDTO.getEmail().equals(user.getEmail())) {
            user.setEmail(updateDTO.getEmail());
            updated = true;
            emailChanged = true;
        }

        if (!updated) {
            return ResponseEntity.badRequest().body("No changes detected.");
        }

        userRepository.save(user);

        if (emailChanged) {
            return ResponseEntity.status(HttpStatus.RESET_CONTENT)
                    .body("Email updated. Please log in again.");
        }

        return ResponseEntity.ok("Profile updated successfully!");
    }
}