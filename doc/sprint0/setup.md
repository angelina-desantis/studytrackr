# Project Setup

So far, our project setup includes a basic front-end, back-end, and database connection. For our front-end, we’re using React. For our back-end, we’re using Spring Boot. And for our database, we’re using PostgreSQL. 

We’ve connected these 3 tools and created a simple, temporary UI using React to show that they are indeed properly connected. The React page contains an enter button and an input box, and when the user enters a course name into the input box and clicks the button, the course entered will then be added to the database in real time.

You can double check this by opening pgAdmin 4, and going to our temporary “Subject” table that we’ve created in our back-end. After refreshing, there should be a new row added to the table that includes the course, and an id assigned to that row.  

These setup starter files are in the main "studytrackr" directory in this repository.

This screenshot shows the spring boot project working on port 8080:

<img width="1782" height="135" alt="8080" src="https://github.com/user-attachments/assets/829b7ec5-da73-4cd7-b14e-853bbb7b9dac" />

This screenshot displays our temporary UI that shows our database, backend, and react frontend are all connected properly:

<img width="1695" height="350" alt="3000" src="https://github.com/user-attachments/assets/e12e9449-853f-41a7-8b9c-2ca9625c00f8" />
