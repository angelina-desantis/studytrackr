# Motivation and Project Description

StudyTrackr is a web application designed to help students organize their study habits, track time spent on different subjects, and maintain consistent study routines. Many students struggle to understand how much time they actually dedicate to each course, and StudyTrackr solves this by providing a clean, simple platform for users to create subjects, track study sessions, and view their progress over time.

At the final stage of development, the project includes a fully-connected full-stack setup featuring a React frontend, a Spring Boot (Java) + Maven backend, and a PostgreSQL database. This allows users to start exploring the features on our website and track their study habits.

---
## Final Features
StudyTrackr supports the following core features: 
- User Accounts and Authentication
- Subject Management
- Timed Study Session Creation
- Mandatory Reflections After Each Session
- Study Session Scheduling
- Scheduled Sessions Calendar
- Priority Sessions Tracking
- Session History
- Study Goal Tracking
- Comprehensive Study Statistics Dashboard


---


# Installation and Setup (Final Development Version)

Follow these steps to run the project on your computer:


## Required Software:

Install the following before starting:

- Git
- Java 17 or newer version
- Eclipse Enterprise IDE (or your preferred IDE)
- Node.js (LTS version)
- PostgreSQL
- pgAdmin 4

(**IMPORTANT:** When installing pgAdmin 4, you will be asked to create a password for your account. REMEMBER this password, as you will need it to connect the database to your backend).



---


## Step 1: Clone the Repository

Open a terminal and run: 

`git clone https://github.com/EECS3311W26/studytrackr.git`

Navigate to the newly cloned directory:

`cd studytrackr`

**The project should contain 2 main folders:**

`studytrackr-frontend` and `studytrackr`


---


## Step 2: Run the Backend (Spring Boot)

In your IDE:

1. Import the backend (studytrackr) folder as a Maven project.
2. Locate the main Spring Boot application file `(/src/main/java/com.example.studytrackr/StudytrackrApplication.java)`
3. Right clicking this file allows you to run as a Java Application. This will set up the server to run on:

   `http://localhost:8080`
   
However, the database must be set up before running it.


---


## Step 3: Database Setup

1. Open pgAdmin 4
2. Create a new database named:

   `studytrackr_app`

*Note: When pulling new versions of the repository, we advise you to drop all tables in pgAdmin 4 before running the application. This will help prevent bugs with the database, as constraints and tables change dynamically during development.*


---


## Step 4: Connect Database to Spring Boot
3. Open the backend project in your preferred IDE
4. Go to: `/src/main/resources/application.properties`
5. In this file, update ONLY the line that asks for your password, and change the current password value to the password you created when signing up for pgAdmin 4.

   `spring.datasource.password=YOUR_PASSWORD`

This file allows Spring Boot to automatically create tables when the project runs. 
Now, you can safely run the Spring Boot application.


---


## Step 5: Set up the Frontend (React)

Open a new terminal and navigate to the directory that contains your `studytrackr-frontend` folder. Run:

`cd studytrackr-frontend`

`npm install`

`npm start`

The front end will now start on the port below, and will connect to our backend running on port 8080. 

`http://localhost:3000`

*Note: Always run `npm install` when pulling new versions of the repository, since external libraries and dependencies are added as needed during development.*


---


## Important notes:

When running the project each day:

1. Start PostgreSQL 
2. Run the backend in Eclipse
3. Start the React frontend using the terminal

**Both the frontend and backend must be running for the application to work properly and for you to see your changes to the site in real-time.**


---


## Contribution:

We do not use git flow. New features and functionalities of the website will be added into their corresponding branches and folders on Github, as this is what we’re using to manage development. 

Any potential bugs will be brought to GitHub Issues.

We do use pull requests. Whenever someone wants to add a new feature to the repository, they will first notify the team of the feature, show that it works, and then create a pull request for the other members to take a look at the code before it is committed to the main repository. All major changes should go through a pull request with a clear ticket number and commit message. 




