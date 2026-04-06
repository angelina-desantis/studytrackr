package com.example.studytrackr.controller;

import com.example.studytrackr.dto.GoalRequestDTO;
import com.example.studytrackr.dto.GoalResponseDTO;
import com.example.studytrackr.dto.GoalStatusDTO;
import com.example.studytrackr.dto.GoalUpdateDTO;
import com.example.studytrackr.model.*;
import com.example.studytrackr.repository.GoalRepository;
import com.example.studytrackr.repository.SessionRepository;
import com.example.studytrackr.repository.SubjectRepository;
import com.example.studytrackr.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = "http://localhost:3000")
public class GoalController {

    private final UserRepository userRepository;
    private final GoalRepository goalRepository;
    private final SubjectRepository subjectRepository;
    private final SessionRepository sessionRepository;

    public GoalController(UserRepository userRepository, GoalRepository goalRepository, SubjectRepository subjectRepository, SessionRepository sessionRepository) {
        this.userRepository = userRepository;
        this.goalRepository = goalRepository;
        this.subjectRepository = subjectRepository;
        this.sessionRepository = sessionRepository;
    }

    @GetMapping("/get")
    public ResponseEntity<?> getGoals(Authentication auth) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Fetch list of study sessions
        List<StudyGoal> goals = goalRepository.findAllByUserId(user.getId());

        // Convert to response DTOs
        List<GoalResponseDTO> responseList = new ArrayList<>();
        for (StudyGoal g : goals) {
            GoalResponseDTO response = new GoalResponseDTO();
            response.setGoalId(g.getId());
            response.setSubjectId(g.getSubject().getId());
            response.setSubjectName(g.getSubject().getName());
            response.setTarget(g.getTarget());
            response.setStatus(g.getStatus());
            response.setGoalType(g.getGoalType());
            responseList.add(response);
        }

        return ResponseEntity.ok(responseList);
    }


    @PostMapping("/create")
    public ResponseEntity<?> create(Authentication auth, @RequestBody GoalRequestDTO goalRequestDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the subject passed in the DTO exists
        Subject subject = subjectRepository.findById(goalRequestDTO.getSubjectId()).orElse(null);
        if (subject == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Subject not found.");
        }

        // If the subject exists, check that it belongs to the logged-in user
        if(!(subject.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.badRequest()
                    .body("Unauthorized to create a study goal with this subject.");
        }

        // At most one study goal per subject for this user
        if (goalRepository.existsByUserIdAndSubjectId(user.getId(), subject.getId())) {
            return ResponseEntity.badRequest()
                    .body("You already have a study goal for this subject.");
        }

        // Check that the target is positive
        if (goalRequestDTO.getTarget() <= 0) {
            return ResponseEntity.badRequest()
                    .body("Target must be positive.");
        }

        // Check that the start time is not null
        if (goalRequestDTO.getStartTime() == null) {
            return ResponseEntity.badRequest()
                    .body("Provide a start time.");
        }

        // Check that the goal type is either daily or weekly
        if (!(goalRequestDTO.getGoalType().equalsIgnoreCase("daily") || goalRequestDTO.getGoalType().equalsIgnoreCase("weekly"))) {
            return ResponseEntity.badRequest()
                    .body("Goal type should be daily or weekly.");
        }

        Time dateTime = new Time();

        // Create the end time for the goal
        if (goalRequestDTO.getGoalType().equalsIgnoreCase("daily")) {
            ZoneId zone = ZoneId.systemDefault();

            LocalDate date = goalRequestDTO.getStartTime().atZone(zone).toLocalDate();

            Instant endTime = date.atTime(23,59).atZone(zone).toInstant();

            dateTime.setStartTime(goalRequestDTO.getStartTime());
            dateTime.setEndTime(endTime);
        }

        if (goalRequestDTO.getGoalType().equalsIgnoreCase("weekly")) {
            ZoneId zone = ZoneId.systemDefault();

            LocalDate date = goalRequestDTO.getStartTime().atZone(zone).toLocalDate();

            Instant endTime = date.plusDays(7).atTime(23,59).atZone(zone).toInstant();

            dateTime.setStartTime(goalRequestDTO.getStartTime());
            dateTime.setEndTime(endTime);
        }

        // Create the goal
        StudyGoal goal = new StudyGoal();
        goal.setUser(user);
        goal.setSubject(subject);
        goal.setDateTime(dateTime);
        goal.setTarget(goalRequestDTO.getTarget());
        goal.setGoalType(goalRequestDTO.getGoalType());


        // Set the status according to whether the user has already done study sessions with the subject
        Long statusSoFar = sessionRepository.sumActiveDurationWithinWindow(dateTime.getStartTime(), dateTime.getEndTime(), user.getId(), subject.getName());

        if (statusSoFar == null) {
            goal.setStatus(0L);
        }
        else {
            goal.setStatus(statusSoFar);
        }
        goalRepository.save(goal);

        // Convert to a DTO
        GoalResponseDTO response = new GoalResponseDTO();
        response.setGoalId(goal.getId());
        response.setSubjectId(goal.getSubject().getId());
        response.setSubjectName(goal.getSubject().getName());
        response.setTarget(goal.getTarget());
        response.setStatus(goal.getStatus());
        response.setGoalType(goal.getGoalType());

        return ResponseEntity.ok(response);
    }


    @PatchMapping("/update/{id}")
    public ResponseEntity<?> update(Authentication auth, @PathVariable("id") Long goalId, @RequestBody GoalUpdateDTO updateDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the goal exists
        StudyGoal goal = goalRepository.findById(goalId).orElse(null);
        if (goal == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Goal not found.");
        }

        // Check that goal belongs to user
        if (!(goal.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Unauthorized to update this goal.");
        }

        // Check that the updateDTO is not null
        if (updateDTO.getGoalType() == null || updateDTO.getGoalType().isBlank() || updateDTO.getSubjectId() == null) {
            return ResponseEntity.badRequest()
                    .body("Cannot update with empty fields.");
        }

        // Check that target is valid
        if (updateDTO.getTarget() <= 0) {
            return ResponseEntity.badRequest()
                    .body("Target must be positive.");
        }

        // Check that the goalType is valid
        if (!(updateDTO.getGoalType().equalsIgnoreCase("daily") || updateDTO.getGoalType().equalsIgnoreCase("weekly"))) {
            return ResponseEntity.badRequest()
                    .body("Goal type should be daily or weekly.");
        }

        // Check that the subject is valid
        Subject subject = subjectRepository.findById(updateDTO.getSubjectId()).orElse(null);
        if (subject == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Subject not found.");
        }

        // If the subject exists, check that it belongs to the logged-in user
        if(!(subject.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.badRequest()
                    .body("Unauthorized to update a study goal with this subject.");
        }

        // Now that everything is valid, only change things that need to be changed
        if (updateDTO.getTarget() != goal.getTarget()) {
            goal.setTarget(updateDTO.getTarget());
        }

        if (!(updateDTO.getGoalType().equalsIgnoreCase(goal.getGoalType()))) {
            goal.setGoalType(updateDTO.getGoalType());

            if (updateDTO.getGoalType().equalsIgnoreCase("daily")) {
                ZoneId zone = ZoneId.systemDefault();

                LocalDate date = goal.getDateTime().getStartTime().atZone(zone).toLocalDate();

                Instant endTime = date.atTime(23,59).atZone(zone).toInstant();

                goal.getDateTime().setEndTime(endTime);
            }

            if (updateDTO.getGoalType().equalsIgnoreCase("weekly")) {
                ZoneId zone = ZoneId.systemDefault();

                LocalDate date = goal.getDateTime().getStartTime().atZone(zone).toLocalDate();

                Instant endTime = date.plusDays(7).atTime(23,59).atZone(zone).toInstant();

                goal.getDateTime().setEndTime(endTime);
            }

        }


        if (!(goal.getSubject().getId().equals(subject.getId()))) {
            if (goalRepository.existsByUserIdAndSubjectIdAndIdNot(user.getId(), subject.getId(), goalId)) {
                return ResponseEntity.badRequest()
                        .body("You already have a study goal for this subject.");
            }

            goal.setSubject(subject);

            Long statusSoFar = sessionRepository.sumActiveDurationWithinWindow(goal.getDateTime().getStartTime(), goal.getDateTime().getEndTime(), user.getId(), subject.getName());

            if (statusSoFar == null) {
                goal.setStatus(0L);
            }
            else {
                goal.setStatus(statusSoFar);
            }
        }

        goalRepository.save(goal);

        // Convert to DTO
        GoalResponseDTO response = new GoalResponseDTO();
        response.setGoalId(goal.getId());
        response.setSubjectId(goal.getSubject().getId());
        response.setSubjectName(goal.getSubject().getName());
        response.setTarget(goal.getTarget());
        response.setStatus(goal.getStatus());
        response.setGoalType(goal.getGoalType());

        return ResponseEntity.ok(response);
    }


    @PatchMapping("/update/status/{id}")
    public ResponseEntity<?> updateStatus(Authentication auth, @PathVariable("id") Long goalId, @RequestBody GoalStatusDTO goalStatusDTO) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the goal exists
        StudyGoal goal = goalRepository.findById(goalId).orElse(null);
        if (goal == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Goal not found.");
        }

        // Check that goal belongs to user
        if (!(goal.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Unauthorized to update this goal.");
        }

        // Check that the status in the DTO is non-negative
        if (goalStatusDTO.getDuration() < 0) {
            return ResponseEntity.badRequest()
                    .body("Duration must be non-negative");
        }

        // Update the status
        goal.setStatus(goal.getStatus() + goalStatusDTO.getDuration());
        goalRepository.save(goal);

        // Create DTO to return
        GoalResponseDTO response = new GoalResponseDTO();
        response.setGoalId(goal.getId());
        response.setSubjectId(goal.getSubject().getId());
        response.setSubjectName(goal.getSubject().getName());
        response.setTarget(goal.getTarget());
        response.setStatus(goal.getStatus());
        response.setGoalType(goal.getGoalType());

        return ResponseEntity.ok(response);
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteGoal(Authentication auth, @PathVariable("id") Long goalId) {
        // Extract the email from the JWT
        String email = auth.getName();

        // Attempt to find the user so we can retrieve their subjects
        User user = userRepository.findByEmail(email)
                .orElse(null);

        // If unable to find the user, return a not found response
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        // Check that the goal exists
        StudyGoal goal = goalRepository.findById(goalId).orElse(null);
        if (goal == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Goal not found.");
        }

        // Check that goal belongs to user
        if (!(goal.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Unauthorized to delete this goal.");
        }

        // Otherwise, delete the goal
        goalRepository.deleteById(goalId);
        return ResponseEntity.ok("Goal deleted successfully!");
    }

}