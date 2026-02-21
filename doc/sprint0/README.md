# Motivation and Project Description

StudyTrackr is a web application designed to help students track and organize their study sessions. Many students struggle to understand how much time they spend studying different subjects or maintaining consistent study habits. This project aims to provide a simple platform where users can create subjects, track study sessions, and view their progress over time.

At the current stage of development, the project includes a basic full-stack setup connecting a React frontend, a Spring Boot backend, and a PostgreSQL database. This allows the developers on our team to start building and testing features together.


# Installation and Setup (Current Development Version)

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


## Step 1: Clone the Repository

Open a terminal and run: 

`git clone https://github.com/EECS3311W26/studytrackr.git`

Navigate to the newly cloned directory:

`cd studytrackr`

**The project should contain 2 main folders:**

`studytrackr-frontend` and `studytrackr`

## Step 2: Run the backend (Spring Boot)

In your IDE:

1. Import the backend (studytrackr) folder as a Maven project.
2. Locate the main Spring Boot application file `(/src/main/java/com.example.studytrackr/StudytrackrApplication.java)`
3. Right click this file and run as a Java Application. This will set up the server to run on:

   `http://localhost:8080`
   
The backend API is now active.

## Step 3: Database Setup

1. Open pgAdmin 4
2. Create a new database named:

   `studytrackr_app`

3. Open the backend project in your preferred IDE
4. Go to: `/src/main/resources/application.properties`
5. In this file, update ONLY the line that asks for your password, and change the current password value to the password you created when signing up for pgAdmin 4.

   `spring.datasource.password=YOUR_PASSWORD`

This file allows Spring Boot to automatically create tables when the project runs.

## Step 4: Set up the frontend (React)

Open a new terminal and navigate to the directory that contains your `studytrackr-frontend` folder. Run:

`cd studytrackr-frontend`

`npm install`

`npm start`

The front end will now start on the port below, and will connect to our backend running on port 8080. 

`http://localhost:3000`

## Important notes for our developers:

When working on the project each day:

1. Start PostgreSQL
2. Run the backend in Eclipse
3. Start the React frontend using the terminal

**Both frontend and backend must be running for the application to work properly and for you to see your changes to the site in real-time.**

## Contribution:

We do not use git flow. New features and functionalities of the website will be added into their corresponding branches and folders on Github, as this is what we’re using to manage development. 

Any potential bugs will be brought to Github Issues.

We do use pull requests. Whenever someone wants to add a new feature to the repository, they will first notify the team of the feature, show that it works, and then create a pull request for the other members to take a look at the code before it is committed to the main repository. All major changes should go through a pull request. 

This project is still in its beginning stages, and this current README file is made for the development team to be able to set up the project on their own workspaces. This file will continue to be updated as the project progresses.



