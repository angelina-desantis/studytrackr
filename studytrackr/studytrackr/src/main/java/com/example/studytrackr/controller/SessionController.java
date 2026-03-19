package com.example.studytrackr.controller;

import com.example.studytrackr.dto.SessionEndDTO;
import com.example.studytrackr.dto.SessionResponseDTO;
import com.example.studytrackr.dto.SessionStartDTO;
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

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "http://localhost:3000")
public class SessionController {

    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;
    private final SubjectRepository subjectRepository;
    private final int CHAR_LIMIT = 2000;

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
                    session.getDateTime(), session.getReflection(), session.getSessionNotes()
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

        StudySession newSession = new StudySession();
        newSession.setSubjectName(subject.getName());
        newSession.setDateTime(time);
        newSession.setUser(user);

        sessionRepository.save(newSession);


        // Create the DTO and send it back
        SessionResponseDTO response = new SessionResponseDTO(newSession.getId(), newSession.getSubjectName(), newSession.getDateTime());

        return ResponseEntity.ok(response);
    }


    @PatchMapping("/complete/{id}")
    public ResponseEntity<?> completeSession(Authentication auth, @PathVariable("id") Long sessionID, @RequestBody SessionEndDTO endDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the given sessionID exists
        StudySession session = sessionRepository.findById(sessionID).orElse(null);
        if (session == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Session does not exist.");
        }

        // Check that the given session belongs to the logged-in user
        if (!(session.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Session does not belong to current user.");
        }

        /*
        Before patching the study session, ensure that it's not already completed
        by checking if the endTime is null
         */
        if (session.getDateTime().getEndTime() != null) {
            return ResponseEntity.badRequest()
                    .body("Session already completed.");
        }

        /*
        Check that the information passed in the DTO is valid
        sessionNotes and reflectionNotes don't need to be checked, since they are optional fields.
         */
        // Check that endTime is not null
        if (endDTO.getEndTime() == null) {
            return ResponseEntity.badRequest()
                    .body("Cannot end a study session with no end time.");
        }

        // Check that endTime isn't before startTime
        if (endDTO.getEndTime().isBefore(session.getDateTime().getStartTime())) {
            return ResponseEntity.badRequest()
                    .body("End time cannot be before start time.");
        }

        // Check that activeDuration is non-negative
        if (endDTO.getActiveDuration() < 0) {
            return ResponseEntity.badRequest()
                    .body("Study session duration must be non-negative.");
        }

        // Check that the focus and energy levels are between 1 and 5
        if (endDTO.getEnergyLevel() < 1 || endDTO.getEnergyLevel() > 5 || endDTO.getFocusLevel() < 1 || endDTO.getFocusLevel() > 5) {
            return ResponseEntity.badRequest()
                    .body("Energy and focus levels should be between 1 and 5, inclusive");
        }

        // Check that the note are shorter than 2000 characters
        if (endDTO.getSessionNotes().length() > CHAR_LIMIT || endDTO.getReflectionNotes().length() > CHAR_LIMIT) {
            return ResponseEntity.badRequest()
                    .body("Notes are too long.");
        }

        // Patch the session now
        Reflection reflection = new Reflection();
        reflection.setEnergyLevel(endDTO.getEnergyLevel());
        reflection.setFocusLevel(endDTO.getFocusLevel());

        if (endDTO.getReflectionNotes() == null || endDTO.getReflectionNotes().isBlank()) {
            reflection.setReflectionNotes("No notes.");
        }
        else {
            reflection.setReflectionNotes(endDTO.getReflectionNotes());
        }

        session.getDateTime().setEndTime(endDTO.getEndTime());
        session.setActiveDuration(endDTO.getActiveDuration());
        session.setReflection(reflection);

        if (endDTO.getSessionNotes() == null || endDTO.getSessionNotes().isBlank()) {
            session.setSessionNotes("No notes.");
        }
        else {
            session.setSessionNotes(endDTO.getSessionNotes());
        }

        sessionRepository.save(session);


        // Now return the patched session to the frontend
        SessionResponseDTO patchedSession = new SessionResponseDTO(session.getId(), session.getSubjectName(),
                session.getActiveDuration(), session.getDateTime(), session.getReflection(), session.getSessionNotes());

        return ResponseEntity.ok(patchedSession);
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
