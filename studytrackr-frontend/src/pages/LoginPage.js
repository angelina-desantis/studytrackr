import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // Handle Form Submission
    const handleSubmit = (e) => {

        e.preventDefault(); // Prevent page reload on submit

        /* Send login credentials to backend */

        fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password }) // Send form data 
        })

            .then(async response => {
                if (response.ok) {
                    alert("Login successful!");
                    const data = await response.json();
                    console.log("Login successful:", data);

                    localStorage.setItem("token", data.token); // Store JWT

                    navigate("/profile"); // Go to profile page
                }
                else {
                    alert("Login failed: invalid email or password");
                }

            })


            .catch(err => { // Catches potential errors
                console.error("Login error:", err);
                alert(err.message || "Error connecting to backend");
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
                    <input type="email" placeholder="email@domain.com" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
                    <strong><p>Password:</p></strong>
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
                    <button type="submit" style={styles.button}>Log In</button>
                </form>

                <p>Don't have an account? <strong>
                    <Link to="/register" style={{ color: "black", fontWeight: "bold" }}>
                        Register here
                    </Link>
                </strong></p>

                {/* Terms and privacy notice (may remove) */}
                <div style={styles.terms}>

                    <br></br>
                    <p>By logging in, you agree to our <strong>Terms of Service</strong> and <strong>Privacy Policy</strong></p>
                </div>
            </div>
        </div>
    );
}

// Inline styling for the login page
const styles = {
    outer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "95vh",
        width: "100vw",
    },
    container: {
        height: "65vh",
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