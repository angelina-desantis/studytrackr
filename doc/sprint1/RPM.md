# Release Planning Meeting Document (RPM.md)

Project Name: StudyTrackr

Version: 1.0

## 1. Meeting Details

Date: February 23, 2026

Time: 1:00PM - 2:30PM

Location: Discord Call

Facilitator: Dennis Ali

## 2. Participants

| Name                    | Attended |
|-------------------------|----------|
| Dennis Ali              | Yes      |
| Angelina De Santis      | Yes      |
| Edward Xu               | Yes      |
| Akshansh Verma          | Yes      |
| Zenith Saw              | Yes      |

Note: All participants attended the meeting and contributed to defining the release goals and scope of the project.

# 3. Release Goal

Objective: Deliver a Minimum Viable Product (MVP) of StudyTrackr that allows users to create accounts, log in, begin interacting with their personal study dashboard, and start a basic study timer while ensuring the frontend, backend, and database are fully integrated.

Expected Outcome: Provide a working application where users can register, authenticate, and access an incomplete, but functional dashboard, allowing the team to analyze the system architecture and provide feedback for future improvements and additions.

Release Goal: To complete an MVP version of StudyTrackr that enables core user functionality such as account creation, login, and access to a study dashboard. 

# 4. Project Scope (Epics / Key Features)

The following epics define the major areas of functionality planned for this release.

## Epic 1: User Authentication System (User Stories 2, 18, 20)

Key Features:
- New users can register an account within the system.
- Registered users can securely log into and out of the application.
- Backend verifies login information and communicates with the database.
- Passwords will be stored securely using hashing.

## Epic 2: Frontend Application Setup

Key Features:
- React frontend environment configured.
- Basic UI structure and website navigation.
- Login and account registration pages created.
- Initial styling and layout setup.

## Epic 3: Timer/Profile Foundation (User Story 2, 4, 8)

Key Features:
- Initial dashboard interface.
- Basic layout for displaying user-related information.
- Connection between frontend and backend services.
- Placeholder components for upcoming features.

# 5. User Stories for Completion of Sprint 1

These are the user stories that have been prioritized for completion for this release:

User Story 2:
As a registered user, I want to log in so that I can access my personalized dashboard and study data.

User Story 4:
As a user who has input the wrong information during account creation, I want to view and update my profile so that I can manage and change my personal account information.

User Story 8:
As a math student getting ready to work on my math homework, I want to start a study session so that I can track my studies in real time.

User Story 18:
As a new user, I want to register for an account so that I can securely save and access my study sessions.

User Story 20:
As a logged-in user, I want to log out so that my account stays secure when I leave my device.

# 6. Discussion Highlights

Prioritization: The team decided to focus first on account creation, authentication, the dashboard, and creating a basic timer since these features allow the rest of the application to function and these are the features that users first come into contact with when getting introduced to StudyTrackr.

Development Progress: The backend, frontend, and database had already been set up and connected to the repository during Sprint 0 so our developers could start implementing features smoothly and as soon as possible. 

Technical Considerations: The team discussed how to ensure smooth communication between frontend and backend services while having different members work on these multi-level features simultaneously. We also discussed our system design.

Next Steps: Begin Sprint 1 development focusing on login functionality, account creation, and the initial dashboard structure. The team will also hold regular meetings and discussions to track progress and cover any issues that arise.

