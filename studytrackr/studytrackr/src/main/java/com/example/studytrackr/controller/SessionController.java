package com.example.studytrackr.controller;

import com.example.studytrackr.dto.SessionEndDTO;
import com.example.studytrackr.dto.SessionResponseDTO;
import com.example.studytrackr.dto.SessionStartDTO;
import com.example.studytrackr.dto.SessionUpdateDTO;
import com.example.studytrackr.model.*;
import com.example.studytrackr.repository.SessionRepository;
import com.example.studytrackr.repository.SubjectRepository;
import com.example.studytrackr.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.time.Instant;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "http://localhost:3000")
public class SessionController {

    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;
    private final SubjectRepository subjectRepository;

    public SessionController(SessionRepository sessionRepository, UserRepository userRepository, SubjectRepository subjectRepository) {
        this.sessionRepository = sessionRepository;
        this.userRepository = userRepository;
        this.subjectRepository = subjectRepository;
    }

    @GetMapping("/get")
    public ResponseEntity<?> getAllSessions(Authentication auth) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Find all study sessions associated with the logged-in user
        List<StudySession> studySessions = sessionRepository.findAllByUserId(user.getId());

        // Turn the study sessions into study session response DTOs for the frontend
        List<SessionResponseDTO> responseList = new ArrayList<>();
        for (StudySession session : studySessions) {
            SessionResponseDTO response = new SessionResponseDTO(
                    session.getId(), session.getSubjectName(), session.getActiveDuration(),
                    session.getDateTime(), session.getReflection(), session.getSessionNotes(), session.isCompleted()
            );

            responseList.add(response);

        }


        return ResponseEntity.ok(responseList);
    }


    @GetMapping("/get/subject-names")
    public ResponseEntity<?> getAllNames(Authentication auth) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Find all distinct subject names from study sessions associated with the logged-in user
        List<String> subjects = sessionRepository.findDistinctSubjectNames(user.getId());

        return ResponseEntity.ok(subjects);
    }


    @PostMapping("/create")
    public ResponseEntity<?> createSession(Authentication auth, @RequestBody SessionStartDTO startDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the fields in the DTO are not null
        if (startDTO.getStartTime() == null || startDTO.getSubjectID() == null) {
            return ResponseEntity.badRequest()
                    .body("Cannot start a study session with empty start time and subject.");
        }
        if (!startDTO.getEndTime().isAfter(startDTO.getStartTime())){
        	return ResponseEntity.badRequest()
        			.body("End time must be after start time.");
        }

        // If non-null, check that the subject passed in the DTO exists
        Subject subject = subjectRepository.findById(startDTO.getSubjectID()).orElse(null);
        if (subject == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Subject doesn't exist.");
        }

        // If the subject exists, check that it belongs to the logged-in user
        if(!(subject.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.badRequest()
                    .body("Unable to create a study session with this subject.");
        }

        // Otherwise, create the study session
        Time time = new Time();
        time.setStartTime(startDTO.getStartTime());
        time.setEndTime(startDTO.getEndTime());

        StudySession newSession = new StudySession();
        newSession.setSubjectName(subject.getName());
        newSession.setDateTime(time);
        newSession.setUser(user);
        
        newSession.setCompleted(false);

        sessionRepository.save(newSession);


        // Create the DTO and send it back
        SessionResponseDTO response = new SessionResponseDTO(newSession.getId(), newSession.getSubjectName(), newSession.getDateTime());

        return ResponseEntity.ok(response);
    }


    @PatchMapping("/update/{id}")
    public ResponseEntity<?> updateSession(
            Authentication auth,
            @PathVariable("id") Long sessionID,
            @RequestBody SessionUpdateDTO updateDTO
    ) {
        String email = auth.getName();
        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        StudySession session = sessionRepository.findById(sessionID).orElse(null);
        if (session == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Session does not exist.");
        }

        // Ensure session belongs to the logged-in user
        if (!session.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Session does not belong to current user.");
        }

        Instant now = Instant.now();

        // Validate start and end times
        if (updateDTO.getStartTime() == null || updateDTO.getEndTime() == null) {
            return ResponseEntity.badRequest().body("Start and end times must be provided.");
        }
        if (updateDTO.getStartTime().isBefore(now)) {
            return ResponseEntity.badRequest().body("Start time cannot be in the past.");
        }
        if (!updateDTO.getEndTime().isAfter(updateDTO.getStartTime())) {
            return ResponseEntity.badRequest().body("End time must be after start time.");
        }

        // Update session fields
        session.getDateTime().setStartTime(updateDTO.getStartTime());
        session.getDateTime().setEndTime(updateDTO.getEndTime());
        session.setSessionNotes(
                (updateDTO.getSessionNotes() == null || updateDTO.getSessionNotes().isBlank())
                        ? "No notes." 
                        : updateDTO.getSessionNotes()
        );

        // Recalculate active duration
        session.setActiveDuration(
                updateDTO.getEndTime().getEpochSecond() - updateDTO.getStartTime().getEpochSecond()
        );
        
        session.setCompleted(true);

        sessionRepository.save(session);

        // Return updated session
        SessionResponseDTO response = new SessionResponseDTO(
                session.getId(),
                session.getSubjectName(),
                session.getActiveDuration(),
                session.getDateTime(),
                session.getReflection(),
                session.getSessionNotes(),
                session.isCompleted()
        );

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteSession(Authentication auth, @PathVariable("id") Long sessionID) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the session exists
        StudySession studySession = sessionRepository.findById(sessionID).orElse(null);
        if (studySession == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Session doesn't exist.");
        }

        // Check that the session belongs to the logged-in user, otherwise, cannot delete
        if (!(studySession.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Unable to delete this session.");
        }

        // If previous tests pass, delete the session
        sessionRepository.deleteById(sessionID);

        return ResponseEntity.ok("Session deleted successfully!");
    }



}