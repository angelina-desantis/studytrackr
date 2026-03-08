//import React from "react";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage.js";
import ProfilePage from "./pages/ProfilePage.js";
import StudyTimer from "./pages/StudyTimer";
import RegisterPage from "./pages/RegisterPage.js";
import TestPage from "./pages/TestPage.js";


function App() {
  
function PrivateRoute({ children }) {
  const userId = localStorage.getItem("userId"); // check if logged in
  return userId ? children : <Navigate to="/login" replace />;
}
  

  return (
   <BrowserRouter>
    <Routes>
      {/*Default Route*/}
        <Route path="/" element={<LoginPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<PrivateRoute> <ProfilePage /> </PrivateRoute>} /> 
        <Route path="/timer" element={<PrivateRoute> <StudyTimer /> </PrivateRoute>} />
        <Route path="/dashboard" element={<TestPage />} />
        <Route path="/subjects" element={<TestPage />} />   
    </Routes>
   </BrowserRouter>

  );
}

export default App;