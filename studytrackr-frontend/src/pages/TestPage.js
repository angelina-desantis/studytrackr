import React, { useState } from "react";
import NavigationBar from "../components/NavigationBar";



function TestPage() {
  return (
    <>
    <NavigationBar/>
    <h1>Hello World</h1>
    </>
  )
}

// Inline styling for the login page
const styles = {
outer:{
    display: "flex",            
    justifyContent: "center",   
    alignItems: "center",       
    height: "95vh",           
    width: "100vw",
},
  container: {
    height: "55vh",
    width: "50vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
    borderColor: "black",   
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)", 
  },
  titlePage: {
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "400px",
    gap: "10px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "7px",
    fontSize: "20px",
    height: "22px",
    paddingLeft: "14px",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "12px",
    backgroundColor: "black",
    color: "white",
    fontWeight: "bold",
    border: "black",
    height: "45px",
    marginTop: "20px",
    marginBottom: "40px",
    transition: "all 0.3s ease",
  },
  terms: {
    width: "350px",
    textAlign: "center",
    color: "gray",
  }
  
};






export default TestPage;