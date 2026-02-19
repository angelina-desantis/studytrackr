import React, { useEffect, useState } from "react";

function App() {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");

  // Load subjects from backend
  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = () => {
    fetch("http://localhost:8080/subjects")
      .then(response => response.json())
      .then(data => setSubjects(data));
  };

  // Add subject to database
  const addSubject = () => {
    if (!newSubject) return;

    fetch("http://localhost:8080/subjects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: newSubject })
    })
      .then(response => response.json())
      .then(() => {
        setNewSubject("");
        fetchSubjects(); // refresh list after adding
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Subjects</h1>

      <input
        type="text"
        value={newSubject}
        onChange={(e) => setNewSubject(e.target.value)}
        placeholder="Enter subject name"
      />

      <button onClick={addSubject}>Add Subject</button>

      <ul>
        {subjects.map(subject => (
          <li key={subject.id}>{subject.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
