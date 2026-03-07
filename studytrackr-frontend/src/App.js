//import React from "react";
import React, { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage.js";
import ProfilePage from "./pages/ProfilePage.js";
import StudyTimer from "./pages/StudyTimer";

function App() {
  const [page, setPage] = useState("login");

  if (page === "profile") {
    return <ProfilePage userId={1} />;
  }

  return (
    <div>
      <LoginPage />
      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button 
          onClick={() => setPage("profile")}
          style={{
            padding: "10px 20px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Go to Profile
        </button>
      </div>
    </div>
  );
}

export default App;