# Project Name: StudyTrackr

**Sprint:** 2

## Meeting Details
- **Date:** March 10, 2026
- **Time:** 2:00pm - 4:00pm
- **Location:** Discord Call
- **Facilitator:** Dennis Ali

### Participants

| Name | Attended |
|------|----------|
| Dennis Ali | Yes |
| Akshansh Verma | Yes |
| Angelina De Santis | Yes |
| Edward Xu | Yes |
| Zenith Saw | Yes |

*Note: All participants attended the meeting and contributed to defining the scope of this sprint.*

---

## Sprint Goal

### Objective
The main objective of sprint 2 is to expand upon the core functionality of StudyTrackr by creating the rest of the pages and their functionalities that were not addressed in sprint 1.

### Expected Outcome
By the end of this sprint, users should be able to save study session and reflection data, schedule study sessions in the scheduling page, view past study sessions in the history page, and be able to add their own unique subjects in the subject page.

### Sprint Goal
The goal of this sprint is to integrate the frontend of the rest of the pages while keeping it connected to the backend and database to ensure proper functionality.

---

## User Stories for Sprint 2

The following user stories have been prioritized for fulfillment during this sprint:

**User Story 1:** 
As a student, I want to reflect on my study session with short questions right after completing it, so that I can evaluate my focus and progress for future sessions.

**User Story 3:**
As a student with a part-time job, I’m too busy to study today because of work, so I want to schedule an upcoming study session for tomorrow so that I can plan my study time in advance.

**User Story 9:**  
As a high school student who has finished studying for tomorrow’s chemistry midterm, I want to stop a study session so that I can finalize and save the session data.

**User Story 10:** 
As a student who’s gotten back a not-so-great test score, I want to view my session history so that I can review past study sessions and see where I can spend more time to improve future grades.

**User Story 11:** 
As a student looking to review the study sessions for one of my many courses, I want to filter my session history by subject so that I can focus on that specific course.

**User Story 13:** 
As a student who has finished or dropped a course, I want to delete subjects/classes so that I can remove irrelevant courses.

**User Story 14:** 
As a graduate student who just spent 5 hours on a difficult homework assignment, I want to add notes during a study session so that I can remember key points or tasks completed during that session.

**User Story 17:** 
As a student with many classes, I want to view all of my subjects so that I can quickly select one when creating a study session.

**User Story 19:** 
As a student of a new class, I want to create a new subject so that I can later categorize my study sessions for this new class.

---

## Decisions on User Stories and Spikes

### Subject Management and Deletion Logic
To ensure data integrity when a subject is deleted from the subjects page, the deletion of a subject should not cascade to existing study sessions. These sessions should remain in the history page with its subject name and time of the session intact. The deletion of the subject should only remove it from dropdown menus used in other pages. It should also be deleted from the database.

### Scheduling Validation
The scheduling of a session feature should have input validation to prevent any user errors and data conflicts. For instance, the end date and time for a session must be after the start date and time. There should be another check for scheduling overlapping study sessions.

---

## Task Breakdown

Each user story has been broken down into specific tasks assigned to different team members.

### User Story 1

**Task 1:** Create the UI for the reflection pop-up page.  
*Assigned to: Zenith Saw*

**Task 2:** When the user ends the session timer, the reflection page pops up.  
*Assigned to: Zenith Saw*

**Task 3:** Implement a button that saves the response, which connects this page to the back-end to store the user's input.  
*Assigned to: Zenith Saw*

**Task 4:** Upon clicking the "save" button, check that all fields (except the optional text-box) have been filled, and return the user to the study session overview.  
*Assigned to: Zenith Saw*

---

### User Story 3

**Task 1:** Create the UI for the scheduling page.  
*Assigned to: Edward Xu*

**Task 2:** When a user clicks on a certain date, a modal should appear that allows the user to fill in details about their upcoming study session, such as the subject, time and duration.  
*Assigned to: Edward Xu*

**Task 3:** When a user clicks on a certain date, a user can select the subject of the study session from their list of subjects.  
*Assigned to: Edward Xu*

**Task 4:** Validate datepicker date and time inputs. End date > start date, and no overlapping study sessions.  
*Assigned to: Edward Xu (bug fixed by Angelina De Santis)*

**Task 5:** Upon clicking the "save" button, check that all fields have been filled.  
*Assigned to: Edward Xu*

**Task 6:** Upon clicking the "save" button, connect to the back-end and save the planned study session in the database.  
*Assigned to: Angelina De Santis*

**Task 7:** Scheduled sessions should show up on the Scheduled Sessions calendar.  
*Assigned to: Edward Xu*

**Task 8:** Scheduled sessions should show up in the multiple views (day, week, month, agenda) when selected.  
*Assigned to: Edward Xu*

**Task 9:** When deleting a subject, scheduled events associated with that subject should also be deleted.  
*Assigned to: Angelina De Santis*

---

### User Story 9

**Task 1:** Add a "Stop & Save" button to the Study Timer UI.  
*Assigned to: Zenith Saw*

**Task 2:** When the user clicks the button, stop the timer.  
*Assigned to: Zenith Saw*

**Task 3:** When the user clicks this button, send the remaining fields (endTime, reflection, etc.) to the backend to complete the study session object.  
*Assigned to: Zenith Saw*

**Task 4:** Create the StudySession Entity in the backend.  
*Assigned to: Angelina De Santis*

**Task 5:** Create New Study Session Object Upon Clicking "Start Session".  
*Assigned to: Zenith Saw*

**Task 6:** Create the StudySessionDTOs that accept input from the frontend and send it to the backend.  
*Assigned to: Angelina De Santis*

---

### User Story 10

**Task 1:** Implement the UI for the "Study History" page.  
*Assigned to: Dennis Ali*

**Task 2:** Implement the UI for the list view of the study session (date, subject, elapsed time).  
*Assigned to: Dennis Ali*

**Task 3:** Implement the UI for the detailed view of the study session (all of the above + reflection + notes).  
*Assigned to: Dennis Ali*

**Task 4:** Implement a "Back" button on the detailed view that returns the user to the list-view.  
*Assigned to: Dennis Ali*

**Task 5:** Fetch study session data from the back-end to populate the list.  
*Assigned to: Dennis Ali*

---

### User Story 11

**Task 1:** Design the UI for the filter component (dropdown, searchable select, or tags).  
*Assigned to: Dennis Ali*

**Task 2:** Create service function to fetch sessions with subject filter.  
*Assigned to: Angelina De Santis*

**Task 3:** Clear filter state when appropriate.  
*Assigned to: Dennis Ali*

**Task 4:** Ensure filter works with existing search/sort functionality.  
*Assigned to: Dennis Ali*

---

### User Story 13

**Task 1:** Make UI for Subject Page.  
*Assigned to: Akshansh Verma*

**Task 2:** Delete button/icon that removes Subject from database.  
*Assigned to: Akshansh Verma*

**Task 3:** Create confirmation modal/dialog "I understand" checkbox.  
*Assigned to: Akshansh Verma*

**Task 4:** Add success/error notification after deletion.  
*Assigned to: Angelina De Santis*

**Task 5:** When deleting a subject, deletions should not cascade to the study session object.  
*Assigned to: Angelina De Santis*

**Task 6:** Deleting a subject only removes that subject from the dropdown menu in the study timer page.  
*Assigned to: Akshansh Verma*

---

### User Story 14

**Task 1:** When session is saved, save both session notes and reflection notes into the session table.  
*Assigned to: Angelina De Santis*

---

### User Story 17

**Task 1:** Create a UI component (like a dropdown or list) on the Study Session creation page to display all subjects.  
*Assigned to: Akshansh Verma*

**Task 2:** Write a database query/API endpoint to fetch and return all subjects belonging to the current user.  
*Assigned to: Angelina De Santis*

**Task 3:** Implement front-end state management so the subject list updates dynamically (without a page refresh) whenever a subject is added, edited, or deleted.  
*Assigned to: Akshansh Verma*

**Task 4:** Implement backend validation on the "Add Subject" endpoint to check if the user already has 10 subjects, and return an error/reject the request if they do.  
*Assigned to: Angelina De Santis*

**Task 5:** Add front-end validation to prevent the user from adding more courses (e.g., disable the "Add Subject" button and display an error message) once the 10-subject limit is reached.  
*Assigned to: Akshansh Verma*

**Task 6:** Ensure the selected subject from the dropdown/list successfully passes its ID/data into the new study session object when created.  
*Assigned to: Angelina De Santis*

---

### User Story 19 (transferred to Akshansh)

**Task 1:** Create button (disabled until valid).  
*Assigned to: Edward Xu*

**Task 2:** Cancel button.  
*Assigned to: Edward Xu*

**Task 3:** Show success notification (subject saved).  
*Assigned to: Edward Xu*

**Task 4:** Add subject as an option in session creation dropdown.  
*Assigned to: Edward Xu*

**Task 5:** Save new subject to subject table.  
*Assigned to: Edward Xu*

## Spikes for Sprint 2

### Spikes Identified

**Spike 1:** Research how to handle overlapping scheduled study sessions (backend query logic for conflict detection, timezone handling)
- **Assigned to:** Edward Xu
- **Estimated Time:** 3 hours

**Spike 3:** Research best practices for implementing a confirmation modal with an "I understand" checkbox for destructive actions (subject deletion)
- **Assigned to:** Akshansh Verma
- **Estimated Time:** 2 hours

---

## Summary of Sprint Planning Decisions

The team agreed that sprint 2 should prioritize completing the end-to-end functionality of the core user flows, which includes saving study sessions with reflections and notes, scheduling future sessions, managing subjects, and viewing session history. Completing these tasks will aid in the completion of the Dashboard in the next sprint.

---

## Next Steps

Team members will begin working on assigned tasks and will participate in regular stand-ups to monitor progress, discuss blockers, and coordinate development.
