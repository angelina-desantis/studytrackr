**Format:**  
**Date (MM/DD/YYYY) - Sprint # Standup #**  
1. What did you work on since the last standup?   
2. What do you commit to next?   
3. When do you think you'll be done?   
4. Do you have any blockers?

-----------------------------------------------

**03/01/2026 - Sprint 1 Standup 1**  
**Time: 4:00PM - 6:00PM**  
**Location: Discord Call**

**Team Member: Dennis Ali**  
1. This is our first standup. Since our first Sprint 1 meeting, I started working on my first couple of  assigned tasks regarding User Story 2. I designed the login page UI with React, and connected the front end to the back end logic that Angelina programmed. 

2. Next, I’m going to help Edward work on the UI of the user registration page, since the backend logic is complete and we’d like a visual representation of how the user registration works rather than testing using Postman. 

3. I should be done with these next steps within the next day. It’s just a matter of making a similar UI to the login page and connecting it to the backend as well.

4. No blockers so far, but it turns out that the secure storage of passwords using hashes is already done by Spring Security in the backend, therefore, Task 4 in User Story 18 has also been completed. 

**Team Member: Angelina De Santis**

1. Since our release planning meeting, I implemented the user login and registration logic for User Story 2 and 18. This included learning how to use Spring Security 6 and JWT to authenticate users. Dennis and I worked out how to safely and correctly merge our branches on GitHub so he could connect his login page to the backend. 

2. Next, I’m going to work with the team members who are doing the user profile UI to write backend methods that handle PUT requests that change the details made during account creation, which would just be the name for now. 

3. I think I should be done this within a day or two, since it only involves writing simple methods. 

4. I don’t anticipate having any blockers at this stage, since the main spike was learning how to use Spring Security since I had never used it before. I spent much longer trying to learn it than I had anticipated in the spikes.

-----------------------------------------------

**03/04/2026 - Sprint 1 Standup 2**  
**Time: 3:00PM - 5:00PM**  
**Location: Discord Call**

**Team member: Zenith Saw**

1. Since the last standup I worked on implementing the UI for the study timer. My other tasks included checking the subject selection before a user can start the timer, along with implementing pause and resume buttons.  
     
2. Next, I am going to tweak the overall UI and work with Akshansh and Edward for study session object creation. I also need to implement the reflection page upon ending a study session.  
     
3. I should be done with my tasks within the next 1-2 days as only simple methods would be needed for the creation of a study session.  
     
4. I have not experienced any blockers so far as I was just working on the frontend.

**Team Member: Edward Xu**

1. Since our last meeting I worked on implementing the UI for the registration page for user story 18 in React, with email, password, and confirm password fields. 

2. Next, I am going to ensure the Register.js file works smoothly with the backend. I also need to make a transition between account registration and profile creation.

3. I should be done with my tasks within a few days, since I would only need to make small changes to the existing code.  
     
4. The main blocker I had was learning how to use React, however I was able to overcome this by using tutorials to learn and apply the features I wanted to implement.

**Team Member: Akshansh Verma**

1. Since the last meet, I have worked on implementing the initial UI for the User Profile page. My other tasks included setting up the backend endpoints needed to handle user registration before we link it to the frontend.  

2. Next, I am going to connect the profile information form to the backend API so that users can update their details in real time. I also need to work with Zenith and Edward to handle the logic that creates a new study session object upon clicking the "Start Session" button.  

3. I should be done with my tasks within the next 48 to 72 hours, as connecting the profile form is a fairly straightforward process. Creating the study session object might take slightly longer since we need to coordinate our parts to ensure the timer and subject selection sync up. 

4. I have not experienced any major blockers so far. I am just waiting on the backend methods for the profile updates to be finalized so I can fully test my frontend connections.

-----------------------------------------------

**03/06/2026 - Sprint 1 Standup 3**  
**Time: 12:30PM - 1:30PM**  
**Location: On Campus**

**Team member: Zenith Saw**

1. Tweaked the study timer page and also implemented the reflection popup when a user decides to end a study session.  

2. Implementing a navigation bar on the study timer page that links to the other pages on the website.  

3. It should take no more than a day to complete these tasks.  

4. I currently have not experienced any blockers while completing my tasks.

**Team member: Edward Xu**

1. I made sure that the user is prompted to fill out empty or invalid fields, with proper validation. I also tested the form to ensure that the data was being stored correctly in the backend.  
     
2. I will modify the UI to better match the UI of the overall website, and continue testing the form functionality to see if any bugs appear. I will also make sure to redirect the user to the login page instead of the profile page after a successful login.  
     
3. I should be done within a few days since most of the core functionality has been implemented.  
     
4. No blockers at the moment.

**Team member: Dennis Ali**

1. Since the last standup, I worked on the logout button on the navbar, and the logic that stops users from being able to backtrack into their account after having logged out. I’ve also updated the registration and login pages to allow users to go to the registration page from the login page if they have no account.   
     
2. Next I want to connect the Profile Page UI frontend to the backend API for correct real-time database updates of user information. 

3. I should be done in the next 2 days. I’ve been busy studying for the 3311 midterm.   
     
4. The profile page logic is currently not working for me. The userId is locally stored when logging in, but it’s stored as undefined. I need to figure out how to fix this so that users can update their account information in real time. 

**Team member: Akshansh Verma**

1. Since the last standup, I continued working on the backend logic for updating user profile information and tested the profile page functionality. I also worked on implementing the UI idea for the creations of the study session object when a user clicks the "Start Session" button.  

2. Next, I will focus on making sure the profile page and study session functionality integrate properly with the frontend components and other features such as the study timer. 

3. I expect to finish these remaining tasks within the next couple of days as most of the core functionality has already been implemented.  

4. I have not encountered any major blockers so far. Most of the work has been coordinating the backend functionality with the frontend components.

**Team member: Angelina De Santis**

1. I decided not to implement the backend for updating the user profile (User Story 4 - Task 2) to address an imbalance in the task distribution, since, when implementing the login backend, it was easiest for me to also do User Story 18 - Task 2 (originally assigned to Edward) and User Story 18 - Task 4 (originally assigned to Dennis).

2. Since my assigned tasks for this sprint are now completed, the next thing I commit to is just making sure everything on Github is merged correctly in the current integration branch (register-login-logic) once everyone finishes their tasks. 

3. This will most likely be done during a future Discord call once everyone has pushed their tasks to a separate branch on GitHub.   
      
4. No blockers.

-----------------------------------------------

**03/07/2026 - Sprint 1 Standup 4**  
**Time: 2:00PM - 4:30PM**  
**Location: Discord Call**

**Team member: Zenith Saw**

1. I worked on implementing the navigation bar from Akshansh’s profile page onto the study timer. I made 
the navigation bar into a component that can easily be used on all pages.  

2. Probably work on the backend for the study timer or UI or the unfinished pages.  

3. N/A  
4. N/A

**Team member: Edward Xu**

1. I moved the email and password validation check/cross icons below the input fields to better match the styling of the Profile and Login pages. I also made a Success prompt with a button redirecting to the Login page after a successful login.  

2. I will take a look at the user stories before Sprint 2 to get ideas of how to implement the different functions outlined.  

3. N/A  
4. N/A

**Team member: Akshansh Verma**

1. Since the last standup, I worked on finalizing the backend functionality for updating user profile information so that users can edit and save their profile details correctly. Add a security measure where only if you know the old password are you able to change things. I am also helping out in the integration of the user profile to, for example, the login page and the other pages in the project.

2. Next I will focus on the assigned tasks after we decide them in the Sprint 2 meeting.  

3. I have finally finished all my tasks that I needed to do for sprint 1. 

4. N/A

**Team member: Dennis Ali**

1. I worked on debugging the Profile Page UI and backend connection that was not working since the last standup meeting. The problem was that the AuthController was only returning a token upon login, so I updated it to also return the user’s id which can then allow the LoginPage to properly store it locally and allow the frontend to fetch account information from the database. I also had to add the userId field into AuthDTO as well.   
     
2. Next I will focus on the following Sprint2 meeting, and the assignment of tasks amongst our teammates.   
     
3. I am done with all of my tasks as of this meeting.  
     
4. Since I’ve fixed this problem, there have been no blockers and Sprint1 has been successfully completed. 

**Team member: Angelina De Santis**

1. After Dennis debugged the Profile Page UI and backend connection, I went back in and showed the group how to use the JWT that I implemented in the backend. It was an oversight of mine not to tell the group about the JWT or how to use it. So I edited the AuthResponseDTO to only send the token again and reconfigured the frontend to store the token and send it when making HTTP requests to endpoints other than “api/auth/**”. 

   Then, I adjusted some backend logic in the UserController and Profile Page to account for edge cases when users attempt to update their profile information. This included checking for differences + non-empty fields before actually changing anything, verifying input formats, and logging the user out if they update their email address (so that the JWT can be regenerated). 

   Additionally, I helped integrate Edward’s registration UI, and adjusted the Profile Page UI and backend to account for his requirements for the email and password formats.

2. At this point in the sprint, there’s nothing left to do. We have our final working version for Sprint 1 and will prepare for Sprint 2. 

3. N/A
4. N/A

