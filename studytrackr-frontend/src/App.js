import React, { useEffect, useState } from "react";
import LoginPage from "./pages/LoginPage.js"; /*Imports the UI for the login page*/

function App() { /*This function contains and controls the whole website*/

  // ---------------------------------------------
  // placeholder comment
  // ---------------------------------------------

  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");


  return (
    

    <div>
      <LoginPage /> 
    </div>
  );
}

export default App;
