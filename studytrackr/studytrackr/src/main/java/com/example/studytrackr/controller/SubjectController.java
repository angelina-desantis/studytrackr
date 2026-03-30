package com.example.studytrackr.controller;

import com.example.studytrackr.dto.SubjectRequestDTO;
import com.example.studytrackr.dto.SubjectResponseDTO;
import com.example.studytrackr.model.Subject;
import com.example.studytrackr.model.User;
import com.example.studytrackr.repository.SubjectRepository;
import com.example.studytrackr.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@CrossOrigin(origins = "http://localhost:3000")
public class SubjectController {

    private final SubjectRepository subjectRepository;
    private final UserRepository userRepository;
    private final int SUBJECT_LIMIT = 10;
    private final int CHAR_LIMIT = 255;
    private final int NAME_LIMIT = 50;

    public SubjectController(SubjectRepository subjectRepository, UserRepository userRepository) {
        this.subjectRepository = subjectRepository;
        this.userRepository = userRepository;
    }

    // Request for getting all subjects related to a user
    @GetMapping("/get")
    public ResponseEntity<?> getAll(Authentication auth) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Get all subjects associated with the user
        List<Subject> subjectList = subjectRepository.findAllByUserId(user.getId());

        // Turn them into SubjectResponseDTOs
        List<SubjectResponseDTO> responseList = new ArrayList<>();

        for (Subject subject : subjectList) {
            SubjectResponseDTO response = new SubjectResponseDTO(subject.getId(), subject.getName());
            responseList.add(response);
        }

        return ResponseEntity.ok(responseList);
    }


    // Request for creating a new subject
    @PostMapping("/create")
    public ResponseEntity<?> createSubject(Authentication auth, @RequestBody SubjectRequestDTO requestDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user to we can connect the subject to the user as a foreign key
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // get the name from the DTO
        String subjectName = requestDTO.getSubjectName();

        // Check that the name in the DTO is not blank/empty
        if (subjectName == null || subjectName.isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Subject name cannot be blank.");
        }

        // Check that the subject name is less than 50 characters
        if (subjectName.length() > NAME_LIMIT) {
            return ResponseEntity.badRequest()
                    .body("Subject name must be 50 characters max.");
        }

        // Check that the subject limit hasn't been reached
        if (subjectRepository.countByUserId(user.getId()) == SUBJECT_LIMIT) {
            return ResponseEntity.badRequest()
                    .body("Subject limit of " + SUBJECT_LIMIT + " has been reached!");
        }

        // Check that the user doesn't already have a subject with this name
        if (subjectRepository.existsByUserIdAndName(user.getId(), subjectName)) {
            return ResponseEntity.badRequest()
                    .body("Subject already exists!");
        }

        // Create the subject if it passes all of the above criteria
        Subject subject = new Subject();
        subject.setUser(user);
        subject.setName(subjectName);

        subjectRepository.save(subject);

        // Return the subject to the frontend in the form of a subject response DTO
        SubjectResponseDTO response = new SubjectResponseDTO(subject.getId(), subject.getName());

        return ResponseEntity.ok(response);
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteSubject(Authentication auth, @PathVariable("id") Long subjectID) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user to we can connect the subject to the user as a foreign key
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the subject exists
        Subject subject = subjectRepository.findById(subjectID).orElse(null);
        if (subject == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Subject doesn't exist.");
        }

        // If the subject exists, check if this subject belongs to the logged-in user
        if (!(subject.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Unable to delete this subject.");
        }


        // If previous criteria succeeds, delete the subject from the database
        subjectRepository.deleteById(subjectID);

        return ResponseEntity.ok("Subject was successfully deleted!");

    }
}