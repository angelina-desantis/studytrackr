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
import SubjectsPage from "./pages/Subjectspage.js";

function App() {
  function PrivateRoute({ children }) {
    const token = localStorage.getItem("token"); // check if logged in, since logging in returns a token
    return token ? children : <Navigate to="/login" replace />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/*Default Route*/}
        <Route path="/" element={<LoginPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              {" "}
              <ProfilePage />{" "}
            </PrivateRoute>
          }
        />
        <Route
          path="/timer"
          element={
            <PrivateRoute>
              {" "}
              <StudyTimer />{" "}
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <TestPage />
            </PrivateRoute>
          }
        />
        {/* <Route
          path="/subjects"
          element={
            <PrivateRoute>
              <TestPage />
            </PrivateRoute>
          }
        /> */}
        <Route
          path="/subjects"
          element={
            <PrivateRoute>
              <SubjectsPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
