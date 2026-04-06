# Project Name: StudyTrackr

**Sprint:** 3

## Meeting Details
- **Date:** March 24, 2026
- **Time:** 10:30am - 11:30am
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

## Sprint Goal

### Objective
The main objective of sprint 3 is to create the main dashboard and add additional functionality to improve the user experience, such as study goals and marking sessions as a priority. 

### Expected Outcome
By the end of this sprint, users should be able to view all of their study history data, such as average time spent studying and most studied subject, and mark upcoming study sessions as a priority.

### Sprint Goal
The goal of this sprint is to create a fully functional study tracking app with all of the desired functionalities that we had planned since the beginning of this project. 

---

## User Stories for Sprint 3
The following user stories have been prioritized for fulfillment during this sprint:

**User Story 5:** 
As a user, I want to see a visual progress bar for my daily study goal so that I can quickly track how close I am to reaching my target study time for the day.

**User Story 6:**
As a high school student struggling in math, I want to mark a study session as a priority so that I can easily track critical sessions that require extra focus.

**User Story 7:**  
As a student who's trying to create a more organized study routine, I want to set a daily study goal so that I can stay motivated to reach a target study time.

**User Story 12:** 
As a user who's studied over the course of a couple days now, I want to see my study dashboard so that I can quickly understand my performance over the span of these days.

**User Story 16:** 
As a student with many scheduled study sessions, I want to view my upcoming sessions so that I can manage my other tasks effectively.

---

## Decisions on User Stories and Spikes

### Daily Goal Progress Bar Logic
To ensure accurate progress tracking for daily study goals, the progress bar should reflect real-time updates whenever a study session is completed. The calculation should compare the total elapsed time of all study sessions completed on the current date against the user's set daily goal. If the user has not set a daily goal, the progress bar should either remain empty or display a prompt to set a goal.

### Priority Session Persistence and Display
To ensure priority markings are reliable and user-friendly, the priority field must be properly stored in the backend model class and persist across app sessions. When a user marks an upcoming session as a priority (via a star toggle icon), the priority status should be saved to the database immediately. On the "Upcoming Sessions" page, priority sessions should be visually highlighted (e.g., with a different background color, a star icon, or bold text).

---

## Task Breakdown

Each user story has been broken down into specific tasks assigned to different team members.

## User Story 5

**Task 1:** Create the UI for the progress bar  
*Assigned to: Zenith Saw*

**Task 2:** Connect to the back-end to calculate total elapsed time from all study sessions on the current date  
*Assigned to: Zenith Saw*

**Task 3:** Connect to the back-end to get the user's study goal  
*Assigned to: Zenith Saw*

**Task 4:** Calculate the ratio of the total elapsed time to the study goal each time a study session is completed to update the progress bar  
*Assigned to: Zenith Saw*

## User Story 6

**Task 1:** Add a star toggle icon to the modal for scheduling an upcoming session from User Story 3 to mark an upcoming study session as a priority  
*Assigned to: Edward Xu*

**Task 2:** Add a new "priority" field to the back-end model class to save this  
*Assigned to: Angelina De Santis*

**Task 3:** On the "Upcoming Sessions" page, update the UI so that priority sessions are highlighted by getting the "priority" field from the back-end  
*Assigned to: Edward Xu*

**Task 4:** Allow user to flag session as "priority" after having created it  
*Assigned to: Edward Xu*

## User Story 7

**Task 1:** Implement the UI for the Study Goals page  
*Assigned to: Zenith Saw*

**Task 2:** Allow the user to create a maximum of 1 study goal per subject  
*Assigned to: Zenith Saw*

**Task 3:** Display when the goal has been reached with progress bar + "complete" message  
*Assigned to: Zenith Saw*

**Task 4:** User can choose weekly or daily goal when creating new study goal  
*Assigned to: Zenith Saw*

**Task 5:** Allow user to delete study goal  
*Assigned to: Zenith Saw*

**Task 6:** Create the model class for study goals  
*Assigned to: Angelina De Santis*

**Task 7:** Create appropriate DTOs  
*Assigned to: Angelina De Santis*

**Task 8:** Implement GET, POST, PUT, and DELETE endpoints in the controller  
*Assigned to: Angelina De Santis*

## User Story 12

**Task 1:** Design responsive dashboard grid layout  
*Assigned to: Dennis Ali*

**Task 2:** Create reusable stat card component  
*Assigned to: Dennis Ali*

**Task 3:** Show all metrics calculated on the dashboard (study time across specified duration, average study duration, etc)  
*Assigned to: Dennis Ali*

**Task 4:** Add date range parameter support (today, last 7 days, 30 days, custom range)  
*Assigned to: Akshansh Verma*

**Task 5:** Show subject distribution via a chart or other visual indicator  
*Assigned to: Akshansh Verma*

## User Story 16

**Task 1:** Implement multiple view toggles (day, week, month, etc)  
*Assigned to: Dennis Ali*

**Task 2:** Show next session on dashboard with countdown  
*Assigned to: Dennis Ali*

**Task 3:** Add dynamic updating  
*Assigned to: Dennis Ali*

## Spikes for Sprint 3

### Spikes Identified

**Spike 1:** When the user refreshes or disconnects during an ongoing study session, the session is saved with null fields into the session history. We need to fix it so that if this happens, the study session is not saved into the history + database. 
- **Assigned to:** Akshansh Verma
- **Estimated Time:** 2 hours

**Spike 2:** When a user sets a daily or weekly study goal and then deletes the subject associated with that goal, the goal currently becomes orphaned in the database, causing potential errors when calculating progress bar percentages. We need to investigate and implement proper cascading logic so that when a subject is deleted, any associated study goals are either automatically deleted or reassigned to a default "General" subject, ensuring the progress bar and study goals page continue to function without crashes.
- **Assigned to:** Zenith Saw
- **Estimated Time:** 3 hours
---

## Summary of Sprint Planning Decisions
The team agreed that sprint 3 should prioritize completing the dashboard and study goals page so the user can track their progress easily. This includes allowing the user to view analytics about their goals and amount of time spent studying. Completing these tasks will result in the completion of the StudyTrackr app and provide users with all the functionality they need to create and track their study history.

---

## Next Steps
Team members will begin working on their final assigned tasks and will participate in regular stand-ups to monitor progress, discuss blockers, and coordinate development to finish this project.
