# Project Name: StudyTrackr

Sprint: 1

## Meeting Details

Date: February 23, 2026
Time: 1:00PM - 2:30PM
Location: Discord Call
Facilitator: Dennis Ali 

## Participants

| Name | Attended |
|----------|----------|
| Dennis Ali    | Yes   |
| Akshansh Verma    | Yes   |
| Angelina De Santis | Yes   |
| Edward Xu | Yes   |
| Zenith Saw | Yes   |

Note: All participants attended the meeting and contributed to defining the scope of this sprint.

## Sprint Goal

### Objective:

The main goal of Sprint 1 is to build the core user access functionality of StudyTrackr by implementing the login page, account creation system, and beginning development of the main dashboard interface.

### Expected Outcome:
By the end of this sprint, users should be able to create an account, log in and out successfully, and access an early version of the main dashboard connected to the backend and database.

### Sprint Goal:
To implement user authentication (login and account creation/update) and begin development of the main dashboard while continuing to keep the frontend, backend, and database properly connected.

## User Stories for Sprint 1
The following user stories have been prioritized for fulfillment during this sprint:

### User Story 2:

As a registered user, I want to log in so that I can access my personalized dashboard and study data.

### User Story 4:

As a user who has input the wrong information during account creation, I want to view and update my profile so that I can manage and change my personal account information.

### User Story 8: 

As a math student getting ready to work on my math homework, I want to start a study session so that I can track my studies in real time.

### User Story 18:

As a new user, I want to register for an account so that I can securely save and access my study sessions.

### User Story 20:

As a logged-in user, I want to log out so that my account stays secure when I leave my device.

## Decisions on User Stories and Spikes

### Authentication System:
The team decided to implement an authentication system using the backend API connected to the database to securely store and verify user login credentials.

### Frontend Integration:
The login page and account creation page will be implemented in the frontend with React and connected to backend endpoints.

### Database Integration:
User account data will be stored in the project database and linked to user sessions.

### Dashboard and Profile Info Development:
Sprint 1 will include the initial layout and structure of the dashboard and profile of the user, with full functionality and features planned for later sprints.

## Task Breakdown

Each user story has been broken down into specific tasks assigned to different team members.

### User Story 2: Account Login

#### Task 1: Design login page UI

Assigned to: Dennis Ali

#### Task 2: Implement backend login authentication logic

Assigned to: Angelina De Santis 

#### Task 3: Connect login form to backend authentication system

Assigned to: Dennis Ali

#### Task 4: Handle login success and error states

Assigned to: Angelina De Santis 

### User Story 4: User Profile 

#### Task 1: Create User Profile UI

Assigned to: Akshansh Verma

#### Task 2: Implement backend logic for updating profile information

Assigned to: Angelina De Santis (Transferred to Akshansh Verma)

#### Task 3: Connect Profile Information form to backend API

Assigned to: Dennis Ali

#### Task 4: Update profile information in database in real-time

Assigned to: Angelina De Santis (Transferred to Akshansh Verma)

### User Story 8: Starting a Study Session

#### Task 1: Make “Study Timer” as home page for this sprint

Assigned to: Zenith Saw

#### Task 2: Implement the UI for the "Study Timer" page

Assigned to: Zenith Saw

#### Task 3: Check Subject Selection Before Starting Timer

Assigned to: Zenith Saw

#### Task 4: Implement the Stopwatch with Pause and Resume functionality 

Assigned to: Zenith Saw

#### Task 5: Create New Study Session Object Upon Clicking "Start Session"

Assigned to: Akshansh Verma

#### Task 6: Selecting Subject Updates Study Session Object

Assigned to: Edward Xu

### User Story 18: Account Creation 

#### Task 1: Create account registration UI

Assigned to: Edward Xu

#### Task 2: Implement backend endpoint for user registration

Assigned to: Edward Xu (Transferred to Angelina De Santis)

#### Task 3: Connect frontend registration form to backend API

Assigned to: Edward Xu

#### Task 4: Store user credentials in database securely

Assigned to: Dennis Ali (Transferred to Angelina De Santis)

### User Story 20: Account Logout

#### Task 1: Create Logout Button on Dashboard UI

Assigned to: Dennis Ali

#### Task 2: Implement backend account logout logic

Assigned to: Angelina De Santis

#### Task 3: Return user to login page after logging out

Assigned to: Dennis Ali

#### Task 4: Ensure secure logging out of account (no backtracking)

Assigned to: Dennis Ali

## Spikes for Sprint 1

### Spikes Identified:

Spike 1: Research best practices for secure authentication between frontend and backend (cryptography, hashing, password storage).

Assigned to: Dennis Ali

Estimated Time: 2 hours

Spike 2: Research how to implement secure log-in and log-out logic in the backend

Assigned to: Angelina De Santis

Estimated Time: 5 hours

## Summary of Sprint Planning Decisions
The team agreed that Sprint 1 should focus on core functionality that allows users to access the system. Since the backend, frontend, and database have already been set up, the next priority is enabling user authentication, account creation, and beginning the main dashboard.
Completing login and account creation will allow the team to build additional features in later sprints on top of an already working system.

## Next Steps
Team members will begin working on assigned tasks and will participate in regular stand-ups to monitor progress, discuss blockers, and coordinate development.
