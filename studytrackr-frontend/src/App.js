//import React from "react";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import LoginPage from "./pages/LoginPage.js";
import ProfilePage from "./pages/ProfilePage.js";
import StudyTimer from "./pages/StudyTimer";
import RegisterPage from "./pages/RegisterPage.js";
import TestPage from "./pages/TestPage.js";


function App() {
  

  

  return (
      <div>
        <LoginPage />
      </div>
  );
}

export default App;