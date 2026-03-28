//import React from "react";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage.js";
import ProfilePage from "./pages/ProfilePage.js";
import StudyTimer from "./pages/StudyTimer";
import RegisterPage from "./pages/RegisterPage.js";
import Register from "./pages/Register.js";
import TestPage from "./pages/TestPage.js";
import Schedule from "./pages/Schedule.js";
import SubjectsPage from "./pages/Subjectspage.js";
import SessionHistory from "./pages/SessionHistory.js";
import StudyGoals from "./pages/StudyGoals.js";


function App() {

  function PrivateRoute({ children }) {
    const token = localStorage.getItem("token"); // check if logged in, since logging in returns a token
    return token ? children : <Navigate to="/login" replace />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Default: open app on Study Goals (skip login for local dev) */}
        <Route path="/" element={<Navigate to="/goals" replace />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<PrivateRoute> <ProfilePage /> </PrivateRoute>} />
        <Route path="/timer" element={<PrivateRoute> <StudyTimer /> </PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><TestPage /></PrivateRoute>} />
        <Route path="/subjects" element={<PrivateRoute><SubjectsPage /></PrivateRoute>} />   
        <Route path="/schedule" element={<PrivateRoute><Schedule/></PrivateRoute>}/>
        <Route path="/subjects" element={<PrivateRoute><SubjectsPage /></PrivateRoute>} />
        <Route path="/history" element={<PrivateRoute><SessionHistory /></PrivateRoute>} />
        <Route path="/goals" element={<StudyGoals />} /> {/* make private route later*/}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
