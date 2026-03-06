import React from "react";
// import { useEffect, useState } from "react"; // Uncomment when using backend
import StudyTimer from "./pages/StudyTimer";

function App() {
  // Backend connection code - commented out for now
  // const [subjects, setSubjects] = useState([]);
  // const [newSubject, setNewSubject] = useState("");

  // // Load subjects from backend
  // useEffect(() => {
  //   fetchSubjects();
  // }, []);

  // const fetchSubjects = () => {
  //   fetch("http://localhost:8080/subjects")
  //     .then(response => response.json())
  //     .then(data => setSubjects(data));
  // };

  // // Add subject to database
  // const addSubject = () => {
  //   if (!newSubject) return;

  //   fetch("http://localhost:8080/subjects", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json"
  //     },
  //     body: JSON.stringify({ name: newSubject })
  //   })
  //     .then(response => response.json())
  //     .then(() => {
  //       setNewSubject("");
  //       fetchSubjects(); // refresh list after adding
  //     });
  // };

  return (
    <StudyTimer />
  );
}

export default App;
