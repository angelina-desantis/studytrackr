package com.example.studytrackr.service;

import com.example.studytrackr.model.StudySession;
import com.example.studytrackr.model.User;
import com.example.studytrackr.repository.SessionRepository;
import com.example.studytrackr.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class StudySessionService {

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public StudySession createSession(StudySession session, Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        session.setUser(user);
        
        // Calculate active duration if needed
        if (session.getDateTime() != null && 
            session.getDateTime().getStartTime() != null && 
            session.getDateTime().getEndTime() != null) {
            long duration = session.getDateTime().getEndTime().getEpochSecond() - 
                           session.getDateTime().getStartTime().getEpochSecond();
            session.setActiveDuration(duration);
        }
        
        return sessionRepository.save(session);
    }

    @Transactional
    public StudySession updateSession(Long sessionId, StudySession sessionDetails) {
        StudySession session = sessionRepository.findById(sessionId)
            .orElseThrow(() -> new RuntimeException("Session not found"));
        
        session.setSubjectName(sessionDetails.getSubjectName());
        session.setSessionNotes(sessionDetails.getSessionNotes());
        session.setDateTime(sessionDetails.getDateTime());
        
        // Recalculate duration if times changed
        if (session.getDateTime() != null) {
            long duration = session.getDateTime().getEndTime().getEpochSecond() - 
                           session.getDateTime().getStartTime().getEpochSecond();
            session.setActiveDuration(duration);
        }
        
        return sessionRepository.save(session);
    }

    @Transactional(readOnly = true)
    public List<StudySession> getUserSessions(Long userId) {
        return sessionRepository.findAllByUserId(userId);
    }

    @Transactional
    public void deleteSession(Long sessionId) {
        sessionRepository.deleteById(sessionId);
    }
}