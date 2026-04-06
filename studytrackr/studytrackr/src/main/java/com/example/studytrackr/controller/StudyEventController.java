package com.example.studytrackr.controller;

import com.example.studytrackr.dto.EventRequestDTO;
import com.example.studytrackr.dto.EventResponseDTO;
import com.example.studytrackr.model.StudyEvent;
import com.example.studytrackr.model.Subject;
import com.example.studytrackr.model.Time;
import com.example.studytrackr.model.User;
import com.example.studytrackr.repository.StudyEventRepository;
import com.example.studytrackr.repository.SubjectRepository;
import com.example.studytrackr.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:3000")
public class StudyEventController {

    private final StudyEventRepository studyEventRepository;
    private final UserRepository userRepository;
    private final SubjectRepository subjectRepository;

    public StudyEventController(StudyEventRepository studyEventRepository, UserRepository userRepository, SubjectRepository subjectRepository) {
        this.studyEventRepository = studyEventRepository;
        this.userRepository = userRepository;
        this.subjectRepository = subjectRepository;
    }

    @GetMapping("/get")
    public ResponseEntity<?> getEvents(Authentication auth) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        List<StudyEvent> studyEventList = studyEventRepository.findAllByUserId(user.getId());

        List<EventResponseDTO> responseList = new ArrayList<>();
        for (StudyEvent e : studyEventList) {
            Time time = new Time();
            time.setStartTime(e.getDateTime().getStartTime());
            time.setEndTime(e.getDateTime().getEndTime());

            EventResponseDTO response = new EventResponseDTO(e.getId(), e.getSubject().getId(), e.getSubject().getName(), time, e.isPriority());

            responseList.add(response);
        }

        return ResponseEntity.ok(responseList);
    }


    @PostMapping("/create")
    public ResponseEntity<?> create(Authentication auth, @RequestBody EventRequestDTO requestDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the dto is not empty
        if (requestDTO.getEndTime() == null || requestDTO.getStartTime() == null || requestDTO.getSubjectId() == null) {
            return ResponseEntity.badRequest()
                    .body("Cannot create a study event with empty fields.");
        }

        // Verify that subjectId corresponds to an existing subject and belongs to this user
        Subject subject = subjectRepository.findById(requestDTO.getSubjectId()).orElse(null);
        if (subject == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Subject not found.");
        }

        if (!(subject.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Subject does not belong to current user.");
        }

        // Verify that endTime is strictly after startTime
        if (requestDTO.getEndTime().isBefore(requestDTO.getStartTime()) || requestDTO.getStartTime().equals(requestDTO.getEndTime())) {
            return ResponseEntity.badRequest()
                    .body("End time must be after start time.");
        }

        // Create the event
        StudyEvent newStudyEvent = new StudyEvent();
        Time time = new Time();
        time.setStartTime(requestDTO.getStartTime());
        time.setEndTime(requestDTO.getEndTime());

        newStudyEvent.setUser(user);
        newStudyEvent.setSubject(subject);
        newStudyEvent.setDateTime(time);
        newStudyEvent.setPriority(requestDTO.isPriority());

        studyEventRepository.save(newStudyEvent);

        // Convert the event to an EventResponse
        EventResponseDTO response = new EventResponseDTO(newStudyEvent.getId(), subject.getId(), subject.getName(), time, newStudyEvent.isPriority());

        return ResponseEntity.ok(response);
    }


    @PutMapping("/update/{id}")
    public ResponseEntity<?> update(Authentication auth, @PathVariable("id") Long eventId, @RequestBody EventRequestDTO requestDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Find the event
        StudyEvent studyEvent = studyEventRepository.findById(eventId).orElse(null);

        // If event is null or doesn't belong to user, send bad request
        if (studyEvent == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Event not found.");
        }

        if (!(studyEvent.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Event does not belong to current user.");
        }

        // Check that the dto is not empty
        if (requestDTO.getEndTime() == null || requestDTO.getStartTime() == null || requestDTO.getSubjectId() == null) {
            return ResponseEntity.badRequest()
                    .body("Cannot create a study event with empty fields.");
        }

        // Verify that subjectId corresponds to an existing subject and belongs to this user
        Subject subject = subjectRepository.findById(requestDTO.getSubjectId()).orElse(null);
        if (subject == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Subject not found.");
        }

        if (!(subject.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Subject does not belong to current user.");
        }

        // Verify that endTime is strictly after startTime
        if (requestDTO.getEndTime().isBefore(requestDTO.getStartTime()) || requestDTO.getStartTime().equals(requestDTO.getEndTime())) {
            return ResponseEntity.badRequest()
                    .body("End time must be after start time.");
        }

        // Change the existing subject
        Time time = new Time();
        time.setStartTime(requestDTO.getStartTime());
        time.setEndTime(requestDTO.getEndTime());

        studyEvent.setSubject(subject);
        studyEvent.setDateTime(time);
        studyEvent.setPriority(requestDTO.isPriority());

        studyEventRepository.save(studyEvent);

        // Convert to DTO
        EventResponseDTO response = new EventResponseDTO(studyEvent.getId(), subject.getId(), subject.getName(), time, studyEvent.isPriority());

        return ResponseEntity.ok(response);
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> delete(Authentication auth, @PathVariable("id") Long eventId) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Find the event
        StudyEvent studyEvent = studyEventRepository.findById(eventId).orElse(null);

        // If event is null or doesn't belong to user, send bad request
        if (studyEvent == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Event not found.");
        }

        if (!(studyEvent.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Event does not belong to current user.");
        }

        // Otherwise, delete it
        studyEventRepository.deleteById(eventId);
        return ResponseEntity.ok("Study event successfully deleted!");
    }

}
