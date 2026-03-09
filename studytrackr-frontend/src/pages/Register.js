import React, { useRef, useState, useEffect } from "react";
import { faCheck, faTimes, faInfoCircle, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;
const NAME_REGEX = /^[A-Za-z ]+$/;

function Register() {

  const [name, setName] = useState("");
  const [validName, setValidName] = useState(false);
  const [nameFocus, setNameFocus] = useState(false);

  const nameRef = useRef();

  const emailRef = useRef(null);
  const [email, setEmail] = useState("");
  const [validEmail, setValidEmail] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);

  const [password, setPassword] = useState("");
  const [validPwd, setValidPwd] = useState(false);
  const [pwdFocus, setPwdFocus] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [matchPwd, setMatchPwd] = useState("");
  const [validMatch, setValidMatch] = useState(false);
  const [matchFocus, setMatchFocus] = useState(false);
  const [showMatchPassword, setShowMatchPassword] = useState(false);

  const [errorMsg, setErrorMsg] =  useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (emailRef.current){
      emailRef.current.focus();
    }
  }, [])

  useEffect(() => {
      const result = NAME_REGEX.test(name);
      setValidName(result);
  }, [name]);

  useEffect(() => {
      const result = EMAIL_REGEX.test(email);
      setValidEmail(result);
  }, [email]);

   useEffect(() => {
      const result = PWD_REGEX.test(password);
      setValidPwd(result);
      const match = password === matchPwd;
      setValidMatch(match);
  }, [password, matchPwd]);

  useEffect(() => {
    setErrorMsg("");
  }, [email, password, matchPwd]);
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validEmail || !validPwd || !validMatch || !validName) {
      setErrorMsg("Invalid input");
      return;
    }
    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }) 
      });

      if (!response.ok){
        const errorText = await response.text();
        setErrorMsg(errorText);
        return;
      }
      setSuccess(true);
      setName("");
      setEmail("");
      setPassword("");
      setMatchPwd("");
    } catch (err){
      console.error(err);
      setErrorMsg("Registration failed");
    }
  };
  const handleGoToLogin = () => {
    window.location.href = "/login";
  }
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  }
  const toggleMatchPasswordVisibility = () => {
    setShowMatchPassword(!showMatchPassword);
  }

// const NavigationBar = () => (
//     <div style={styles.navbar}>
//       <div style={styles.logo}>StudyTrackr</div>
//       <div style={styles.navLinks}>
//         <a href="/register" style={styles.navLink}>Register</a>
//         <a href="/login" style={styles.navLink}>Login</a>
//         <a href="/dashboard" style={styles.navLink}>Dashboard</a>
//         <a href="/subjects" style={styles.navLink}>Subjects</a>
//         <a href="/timer" style={styles.navLink}>Timer</a>
//       </div>
//     </div>
//   );

  const SuccessPage = () => (
    <div style={styles.outer}>
      {/* <NavigationBar /> */}
      <div style={styles.container}>
        <div style={styles.successContent}>
          <h1 style={styles.successTitle}>Success!</h1>
          <p style={styles.successMessage}>
            Your account has been created successfully.
          </p>
          
          {/* Simple Login Button */}
          <button 
            onClick={handleGoToLogin}
            style={styles.loginButton}
          >
            Go to Login
          </button>
        </div>
      </div>
    </div>
  );


  if (success){
    return <SuccessPage />;
  }

  return (

 <div style={styles.outer}>
    {/* <NavigationBar /> */}
            <div style={styles.container}>

                {/* Page title and welcome message */}
                <div style={styles.titlePage}>
                    <strong>
                        <h1>Welcome to StudyTrackr</h1>
                    </strong>
                    <p>Create your account to start a new session</p>
                </div>

                {/* Registration */}
                <form onSubmit={handleSubmit} style={styles.form}>
                    {/* email field */}
                        <label htmlFor="email" style = {styles.label}>
                          <strong> Email Address: </strong>
                          </label>
                        <input 
                          type="email" 
                          placeholder="email@domain.com" 
                          ref={emailRef}
                          autoComplete = "off"
                          value={email} 
                          onChange={(e) => setEmail(e.target.value)} 
                          required style={styles.inputWithIcon}
                          aria-invalid={validEmail ? "false" : "true"}
                          aria-describedby="emailnote"
                          onFocus={() => setEmailFocus(true)}
                          onBlur={() => setEmailFocus(false)}
                        />
                        {(email || emailFocus) && (
                        <p id="emailnote" style = {styles.noteWithIcon}>
                            <FontAwesomeIcon 
                            icon={!email ? faInfoCircle : (validEmail ? faCheck : faTimes)}
                            style = {{
                              color: !email ? "#666" : (validEmail ? "#4CAF50" : "#f44336"),
                              marginRight: "6px"
                            }}
                            />
                            {!email ? "Email is required" : (validEmail ? "Valid email address" : 
                              "Must be a valid email address")}
                        </p>
                        )}

                        {/* name field */}
                        <label htmlFor="name" style={styles.label}>
                          <strong>Name:</strong>
                        </label>

                        <input
                          type="text"
                          placeholder="John Doe"
                          ref={nameRef}
                          autoComplete="off"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          style={styles.inputWithIcon}
                          aria-invalid={validName ? "false" : "true"}
                          aria-describedby="namenote"
                          onFocus={() => setNameFocus(true)}
                          onBlur={() => setNameFocus(false)}
                        />

                        {(name || nameFocus) && (
                          <p id="namenote" style={styles.noteWithIcon}>
                            <FontAwesomeIcon
                              icon={!name ? faInfoCircle : validName ? faCheck : faTimes}
                              style={{
                                color: !name ? "#666" : validName ? "#4CAF50" : "#f44336",
                                marginRight: "6px",
                              }}
                            />
                            {!name
                              ? "Name is required"
                              : validName
                              ? "Looks good!"
                              : "Name must contain only letters"}
                          </p>
                        )}


                        {/* password field */}
                        <label htmlFor="password" style = {styles.label}>
                          <strong>Password:</strong>
                          </label>
                         
                        <div style = {styles.inputWrapper}>
                        <input 
                          type={showPassword ? "text" : "password"}
                          placeholder="Password" 
                          value={password} 
                          onChange={(e) => setPassword(e.target.value)} 
                          required style={styles.inputWithIcon} 
                          aria-invalid ={validPwd ? "false" : "true"}
                          aria-describedby="pwdnote"
                          onFocus={() =>  setPwdFocus(true)}
                          onBlur={() => setPwdFocus(false)}          
                        />
                        <button
                          type = "button"
                          onClick={togglePasswordVisibility}
                          style = {styles.eyeButtonInside}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          >
                            <FontAwesomeIcon icon = {showPassword ? faEyeSlash : faEye}/>
                          </button>
                        </div>
                        {(password || pwdFocus) && (
                        <p id="pwdnote" style = {styles.noteWithIcon}>
                          <FontAwesomeIcon 
                          icon={!password ? faInfoCircle : (validPwd ? faCheck : faTimes)}
                          style={{
                            color: !password ? "#666" : (validPwd ? "#4CAF50" : "#f44336"),
                            marginRight: "6px"
                          }}
                        />
                        {!password ? "Password is required" :
                          (validPwd ? "Password meets requirements" :
                            "8-24 chars: upper, lower, number, special (!@#$%)")}
                        </p>
                        )}
                        {/* Confirm Password */}
                        <label htmlFor="confirm-password" style = {styles.label}>
                          <strong>Confirm Password:</strong>
                        </label>
                        <div style={styles.inputWrapper}>
                        <input 
                          type={showMatchPassword ? "text" : "password"} 
                          value = {matchPwd}
                          placeholder="Confirm Password" 
                          onChange={(e) => setMatchPwd(e.target.value)} 
                          required style={styles.inputWithIcon} 
                          aria-invalid={validMatch ? "false" : "true"}
                          aria-describedby="confirmnote"
                          onFocus={() => setMatchFocus(true)}
                          onBlur={() => setMatchFocus(false)}                       
                        />
                        <button
                          type = "button"
                          onClick={toggleMatchPasswordVisibility}
                          style={styles.eyeButtonInside}
                          aria-label={showMatchPassword ? "Hide password" : "Show password"}
                          >
                            <FontAwesomeIcon icon={showMatchPassword ? faEyeSlash : faEye}/>
                        </button>
                        </div>
                        {(matchPwd || matchFocus) && (
                        <p id="confirmnote" style={styles.noteWithIcon}>
                          <FontAwesomeIcon 
                          icon={!matchPwd ? faInfoCircle : (validMatch ? faCheck : faTimes)}
                          style={{
                            color: !matchPwd ? "#666" : (validMatch ? "#4CAF50" : "#f44336"),
                            marginRight: "6px"
                          }}
                          />
                          {!matchPwd ? "Please confirm your password" :
                          (validMatch ? "Passwords match" : "Passwords must match")}
                        </p>
                        )}
                        {/* Error Message*/}
                        {errorMsg && (
                          <p style={styles.errorMessage}>{errorMsg}</p>
                        )}

                        {/* Submit Button */}
                        <button 
                        type="submit" 
                        style={styles.button}
                        disabled = {!validEmail || !validPwd || !validMatch}
                        >
                          Create Account
                        </button>
                </form>
            </div>
        </div>
    );
  }
  
const styles = {
outer:{
    display: "flex",            
    justifyContent: "center",   
    alignItems: "center",       
    minHeight: "100vh",           
    width: "100vw",
},
 navbar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    backgroundColor: "white",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    zIndex: 100,
  },
logo: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "black",
    cursor: "default",
    letterSpacing: "-0.5px",
  },
  navLinks: {
    display: "flex",
    gap: "30px",
  },
  navLink: {
    textDecoration: "none",
    color: "#666",
    fontSize: "16px",
    fontWeight: "500",
    transition: "color 0.3s ease",
    cursor: "pointer",
    padding: "5px 0",
    borderBottom: "2px solid transparent",
  },
  container: {
    height: "auto",
    width: "50vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
    borderColor: "black",   
    backgroundColor: "white",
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
 
   // Wrapper for inputs with icons
  inputWrapper: {
    position: "relative",
    width: "100%",
    marginBottom: "5px",
  },
  // Input style for fields with icons (password fields)
  inputWithIcon: {
    padding: "12px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
    outline: "none",
    transition: "border-color 0.3s ease",
    width: "100%",
    paddingRight: "40px", // Space for the eye icon
    boxSizing: "border-box",
  },
  
  // Eye button inside the input
  eyeButtonInside: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#999", // Light gray color
    opacity: "0.7", // Translucent
    fontSize: "16px",
    padding: "5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "opacity 0.3s ease, color 0.3s ease",
    ":hover": {
      opacity: "1",
      color: "#666",
    },
  },
  noteWithIcon: {
  fontSize: "12px",
  color: "#666",
  margin: "0 0 15px 0",
  display: "flex",
  alignItems: "center",
  backgroundColor: "#f8f9fa",
  padding: "8px 12px",
  borderRadius: "6px",
  border: "1px solid #eaeaea",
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
  successContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    textAlign: "center",
  },
  successTitle: {
    fontSize: "32px",
    color: "#333",
    marginBottom: "10px",
  },
  successMessage: {
    fontSize: "16px",
    color: "#666",
    marginBottom: "30px",
  },

  loginButton: {
  padding: "12px 24px",
  fontSize: "16px",
  cursor: "pointer",
  borderRadius: "8px",
  backgroundColor: "#000000",
  color: "white",
  fontWeight: "bold",
  border: "none",
  width: "200px",
  transition: "all 0.3s ease",
  ":hover": {
    backgroundColor: "#000000",
  },

  },
   valid: {
    color: "#4CAF50",  
    marginLeft: "8px",
    fontSize: "14px",
    display: "inline-flex",
    alignItems: "center",
  },
  
  invalid: {
    color: "#f44336",  
    marginLeft: "8px",
    fontSize: "14px",
    display: "inline-flex",
    alignItems: "center",
  },
  
  label: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    color: "#333",
    marginBottom: "5px",
  },
  terms: {
    width: "350px",
    textAlign: "center",
    color: "gray",
  },
 instructions: {
    fontSize: "12px",
    color: "#666",
    margin: "5px 0",
  },
  offscreen: {
    position: "absolute",
    left: "-9999px",
  },
  errorMessage: {
    color: "red",
    fontSize: "14px",
    textAlign: "center",
  },
  
}

export default Register;