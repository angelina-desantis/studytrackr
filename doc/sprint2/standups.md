**03/14/2026 - Sprint 2 Standup #1**

**Time: 10:30AM**

**Location: Discord Messages**

**Team member: Angelina De Santis**

1. Since the Sprint 2 planning meeting, I completed the backend API for creating, retrieving, and deleting subjects (SubjectController and related DTOs). I also wrote detailed documentation on our Google Doc to make it easier for the frontend devs to know what to send to the backend and what the backend returns. 
2. Next, I commit to finishing the backend API for creating, retrieving, updating, and deleting study sessions. 
3. I will be done tomorrow. 
4. No blockers so far.

**Team member: Akshansh Verma**

1. Since the planning meeting, I’ve been focusing on User Story 13. I built out the main UI for the Subject Page and added the delete button/icon for removing subjects. I also started working on the logic so that deleting a subject removes it from the timer dropdown menu.

2. Next, I’ll finish the confirmation modal ("I understand" checkbox) so users don't accidentally delete their classes.

3. I should have all the Subject Page frontend tasks wrapped up in 2 days.

4. No major blockers. I brought up an edge case to Angelina about creating a new subject with the same name as a deleted one, so we are coordinating on how the backend will handle that deletion logic.

**Team member: Edward Xu**

1. Since the first meeting, I’ve been working on the schedule page, creating the 
calendar UI and datepicker for users to schedule study sessions.

2. I will start working on the modal for editing existing session details, and prevent users from selecting invalid dates(end time before start time, past dates).

3. I should be able to complete my tasks within a week.

4. No major blockers, to test the functionality of the page I may need to update the
backend to have scheduled events separate from study sessions to avoid  redundant columns.

**03/16/2026 - Sprint 2 Standup #2**

**Time: 7:30PM**

**Location: Discord Messages**

**Team member: Angelina De Santis**

1. Since the last standup, I completed the backend API for creating, retrieving, updating and deleting study sessions (SessionController and related models and DTOs). I also wrote documentation for the SessionController for the frontend devs.
   
2. Next, I commit to addressing the issue that Akshansh brought to my attention about users being unable to create a new subject with the same name as a soft-deleted one. 

3. I will be done tomorrow.
   
4. My only blocker is that I’m debating between soft-deletion or hard-deletion of subjects. I feel like subjectID should be a FK in the study session table, but when the user deletes a subject, we don’t want it to cascade to the associated study sessions, since it’ll erase some of their study history. As a result, I implemented soft-deletion, but I will try to find a way to use hard deletion or change the logic in the POST method. Ultimately, my solution affects the filtering of study sessions, so that’s another consideration.

**Team member: Akshansh Verma**

1. What did you work on since the last standup? I finished my tasks for User Story 13. The Subject Page UI is fully done, the confirmation modal works, and subjects successfully disappear from the frontend dropdown when deleted. Angelina updated the backend API to use hard-deletion, which fixed the bug we were looking at.
   
2. What do you commit to next? I am moving on to User Story 17. I'll be creating the UI dropdown for the Study Session creation page and implementing the frontend state management so the subject list updates dynamically without needing a page refresh.
   
3. When do you think you'll be done? This should take me about 3 or 4 days to get completely smoothed out.
   
4. Do you have any blockers? None right now. I'm just waiting on the final API endpoints for fetching the subjects to fully connect my dynamic list, but I can use mock data in the meantime.

**Team member: Dennis Ali**

1. Since our Sprint2 planning meeting, I’ve started working on the UI for the Study Session history. I’ve included the subject dropdown that will allow users to filter their history by subject. I’ve also created the general layout and structure of the list of past sessions. 

2. I want to finish making the list of days and their sessions look cleaner, along with adding more functionality. 

3. I should be done by the end of tomorrow.

4. No blockers so far, everything is going smoothly. For now, I’m using mock subject and session objects in my react page files because I have not yet connected my front end to the dynamic subject and session backend that my teammates are working on. 

**Team member: Zenith Saw**

1. Since the Sprint 2 planning meeting, I created a “Stop & Save” button for the Study timer UI and also added its functionality.

2. Next, I need to work on the reflection pop-up once the user ends the study session.

3. This should take me a day or two.

4. I have not experienced any blockers so far. 

**03/17/2026 - Sprint 2 Standup #3**

**Time: 2:00pm**

**Location: Discord Call**

**Team member: Dennis Ali**

1. Since our last standup, I’ve finished the layout and design of the session history list, and completed the option to filter sessions by their subject. I’ve also allowed the ability for users to delete any sessions from their history by pressing the trash icon in the top right corner of the session in the list, along with a prompt that asks them if they’re sure they want to delete it. 

2. Next I want to work on fixing the popup that comes up when the user presses a certain session. Right now, it’s not showing all of the information we want from when the user saves the session. Also, I’m hoping by the next standup to have connected the backend to the frontend and start testing with actual subject and session objects from our database.

3. This will likely take a couple of days. 

4. No blockers as of now.


**Team member: Angelina De Santis**

1. Since the last standup, I changed the Subject API to use hard-deletion. I achieved this by storing the subject name in the study session table as a field, rather than a FK, since Dennis told me his filtering implementation uses the name, not the ID. This fixes Akshansh’s discovery of being unable to reuse the name of a deleted subject and also allows subjects to be safely deleted without impacting the associated study sessions. I also updated the documentation for the SubjectController and SessionController to reflect the new changes.
   
2. Next, I commit to implementing how the backend handles the storage of scheduled study sessions from User Story 3.
   
3. This will probably take a few days.

4. My only blocker is that I’m trying to choose the best design and waiting to see how Edward’s frontend works, since that might give me some insight.

**Team member: Zenith Saw**

1. Since the last standup, I created the UI for the reflection pop-up when a user ends the timer. This reflection has a button to save the response, which connects to the backend to store the user input. It also checks that all fields are filled except for the optional text-box.

2. Removing the X button from the reflection pop-up and also not letting users click the background to exit from the reflection page. This ensures that the reflection is mandatory.

3. This should only take a day to complete.

4. I have not experienced any blockers with my tasks so far. I used Postman to create mock subjects to test the functionality of the timer.

**03/19/2026 - Sprint 2 Standup #4**

**Time: 2:30pm**

**Location: Discord Messages**

**Team member: Akshansh Verma**

1. I completed the dynamic state management for the subject list on the session creation page. I also finished adding the frontend validation that checks if a user has hit the 10-subject limit, which disables the "Add Subject" button and throws an error message if they try to add more.
   
2. Since my assigned tasks for this sprint are done, I commit to helping review pull requests, cleaning up my code, and doing some full-system testing with Dennis and Edward to make sure all our frontend components are playing nicely together before the deadline.
   
3. My main tasks are done, but I'll be testing through the end of the sprint.
   
4. No blockers!

**Team Member: Edward Xu**

1. Since the last standup, I completed the date and time validation to disable invalid dates, and allowed users to edit sessions by clicking on the scheduled session on the calendar.
 
2. I will work on integrating the subjects with the schedule page, with a dropdown of  the user’s subjects being a required field when scheduling a session.
 
3. I think I’ll be done by the next few days.
 
4. No blockers, as Akshansh’s subject page allows me to start testing the subject integration immediately.

**Team member: Dennis Ali**

1. Since the last standup I completed the fully functional session history page + popup and connected it to the backend/session and subject objects instead of using mock subjects and sessions objects in our html.
  
2. I’ve finished all of my tasks, so next I will work on helping others with their tasks and debugging any issues that may come up.
   
3. I will be working on this until the last day of sprint 2.
   
4.  No blockers.

**Team member: Angelina De Santis**

1. Since the last standup I helped merge Akshansh, Dennis, and Zenith’s work on GitHub. I also worked with Edward to fix bugs in the backend and frontend related to scheduled session / study event creation. I also added some minor updates to the backend with regards to foreign keys and cascading deletions
   
2. Since I fixed all of the major bugs and created the final working version for Sprint 2, my tasks are complete and the team can focus on sprint 3 planning now.
   
3. We’ll do sprint 3 planning in the next 1-2 days.
   
4. No blockers.


