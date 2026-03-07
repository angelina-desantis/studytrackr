import React, { useState } from "react";

function LoginPage(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Handle Form Submission
    const handleSubmit = (e) => {
    
    e.preventDefault(); // Prevent page reload on submit
    
    /* Send login credentials to backend */

    /*
    // MOCK LOGIN RESPONSE
    if (email === "test@example.com" && password === "1234") {
        console.log("Login successful (mock)!");
        alert("Login successful!");
    } else {
        console.log("Login failed (mock)");
        alert("Login failed!");
    }*/

    //real backend login request
    
    fetch("http://localhost:8080/api/auth/login", { 
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password }) // send form data 
    }) 

    .then(response => {
        if (response.ok) {  // Backend said login is successful 
            console.log("Login successful!");
            
        } else { // Backend returned error (invalid credentials) 
            console.log("Login failed: invalid email or password");
            alert("Login failed: invalid email or password"); // simple error display 
        }
    })

    .catch(err => { // Network or other fetch errors 
        console.error("Error connecting to backend:", err);
        alert("Error connecting to backend");
    }); 

    };

    return (
        <div style={styles.outer}>
            <div style={styles.container}>

                {/* Page title and welcome message */}
                <div style={styles.titlePage}>
                    <strong>
                        <h1>StudyTrackr</h1>
                        <h1>Welcome Back!</h1>
                    </strong>
                    <p>Log in to continue tracking your study sessions</p>
                </div>

                {/* Login form */}
                <form onSubmit={handleSubmit} style={styles.form}>
                    <strong><p>Email Address:</p></strong>
                        <input type="email" placeholder="email@domain.com" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input}/>
                        <strong><p>Password:</p></strong>
                        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
                        <button type="submit" style={styles.button}>Log In</button>
                </form>

                {/* Terms and privacy notice (may remove) */}
                <div style={styles.terms}>
                    <p>By logging in, you agree to our <strong>Terms of Service</strong> and <strong>Privacy Policy</strong></p>
                </div>
            </div>
        </div>
    );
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






export default LoginPage;