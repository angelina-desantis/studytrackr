import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import NavigationBar from '../components/NavigationBar';

function ProfilePage({}) {
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(true);

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PASS_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%]).{8,24}$/;

  const token = localStorage.getItem("token");

  const navigate = useNavigate(); 
  const location = useLocation(); 

  const fetchProfile = () => {
    fetch("http://localhost:8080/api/users/me", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
      .then((res) => {
        if (!res.ok) {
          setMessage("Failed to fetch profile.")
          setMessageType("error");
        }
        return res.json(); 
      })
      .then((data) => {
        setProfile({ name: data.name || "", email: data.email || "" });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  useEffect(() => {
    fetchProfile();
  }, [location.key]);

  // useEffect(() => {
  //   fetch("http://localhost:8080/api/users/me", {
  //     method: "GET",
  //     headers: {
  //       "Authorization": `Bearer ${token}`,
  //       "Content-Type": "application/json"
  //     }
  //   })
  //     .then((res) => {
  //       if (!res.ok) {
  //         setMessage("Failed to fetch profile.")
  //         setMessageType("error");
  //       }
  //       return res.json(); 
  //     })
  //     .then((data) => {
  //       setProfile({ name: data.name || "", email: data.email || "" });
  //       setLoading(false);
  //     })
  //     .catch(() => setLoading(false));
  // }, []);

  const handleSave = () => {
    if (!currentPassword) {
      setMessage("Please enter your current password to make changes.");
      setMessageType("error");
      return;
    }

    if (!profile.name.trim()) {
      setMessage("Name cannot be empty.");
      setMessageType("error");
      return;
    }

    if (!profile.email.trim()) {
      setMessage("Email cannot be empty.");
      setMessageType("error");
      return;
    }


    if (!EMAIL_REGEX.test(profile.email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }


    if (password && !PASS_REGEX.test(password)) {
      setMessage("Password must be 8-24 chars and include upper, lower, number, and special (!@#$%).");
      setMessageType("error");
    }

    if (password && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }

    // if (password && password.length < 8) {
    //   setMessage("Password must be at least 8 characters.");
    //   setMessageType("error");
    //   return;
    // }

    const payload = {
      ...profile,
      currentPassword,
      ...(password && { password }),
    };

    console.log("Sending payload:", payload);
    //console.log("User ID:", userId);  

    fetch("http://localhost:8080/api/users/me", {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json" 
      },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        const text = await res.text();

        if (res.status === 205) {
          alert("Your email was updated. Please log in again.");
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
          return;
        }

        if (res.ok) {
          setMessage("Profile updated successfully!");
          setMessageType("success");
          setPassword("");
          setConfirmPassword("");
          setCurrentPassword("");
        } 
        
        else {
          setMessage(text || "Error updating profile.");
          setMessageType("error");
        }
      })
      .catch(() => {
        setMessage("Could not connect to server.");
        setMessageType("error");
      });
  };

  const EyeIcon = ({ visible }) =>
    visible ? (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#aaa"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ) : (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#aaa"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );

  if (loading)
    return (
      <div style={styles.outer}>
        <NavigationBar />
        <p>Loading profile...</p>
      </div>
    );

  return (
    <div style={styles.outer}>
      <NavigationBar />

      <div style={styles.container}>
        {/* Title */}
        <div style={styles.titlePage}>
          <strong>
            <h1 style={{ margin: "0 0 4px 0" }}>My Profile</h1>
          </strong>
          <p style={{ margin: "0 0 24px 0", color: "#888", fontSize: "14px" }}>
            View and update your account information
          </p>
        </div>

        {/* Account Information */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Account Information</h2>
          <div style={styles.divider} />

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Name</label>
            <input
              style={styles.input}
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              placeholder="Enter your name"
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              placeholder="email@domain.com"
            />
          </div>
        </div>

        {/* Verify Identity */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Verify Identity</h2>
          <div style={styles.divider} />
          <p style={styles.passwordHint}>Required to save any changes</p>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Current Password</label>
            <div style={styles.inputWrapper}>
              <input
                style={styles.inputInner}
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter your current password"
              />
              <button
                type="button"
                style={styles.eyeButton}
                onClick={() => setShowCurrentPassword((v) => !v)}
              >
                <EyeIcon visible={showCurrentPassword} />
              </button>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Change Password</h2>
          <div style={styles.divider} />
          <p style={styles.passwordHint}>
            Leave blank if you don't want to change your password
          </p>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>New Password</label>
            <div style={styles.inputWrapper}>
              <input
                style={styles.inputInner}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
              />
              <button
                type="button"
                style={styles.eyeButton}
                onClick={() => setShowPassword((v) => !v)}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Confirm New Password</label>
            <div
              style={{
                ...styles.inputWrapper,
                borderColor:
                  confirmPassword && password !== confirmPassword
                    ? "#f87171"
                    : confirmPassword && password === confirmPassword
                      ? "#86efac"
                      : "#ddd",
              }}
            >
              <input
                style={styles.inputInner}
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
              />
              <button
                type="button"
                style={styles.eyeButton}
                onClick={() => setShowConfirmPassword((v) => !v)}
              >
                <EyeIcon visible={showConfirmPassword} />
              </button>
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p style={styles.errorText}>Passwords do not match</p>
            )}
            {confirmPassword && password === confirmPassword && password && (
              <p style={styles.successText}>Passwords match ✓</p>
            )}
          </div>
        </div>

        {/* Message Banner */}
        {message && (
          <div
            style={{
              ...styles.messageBanner,
              backgroundColor:
                messageType === "success" ? "#f0fdf4" : "#fef2f2",
              borderColor: messageType === "success" ? "#86efac" : "#fca5a5",
              color: messageType === "success" ? "#166534" : "#991b1b",
            }}
          >
            {message}
          </div>
        )}

        {/* Buttons */}
        <div style={styles.buttonRow}>
          <button
            style={styles.cancelButton}
            onClick={() => (window.location.href = "/timer")}
          >
            Back to Dashboard
          </button>
          <button style={styles.saveButton} onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  outer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    width: "100vw",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial, sans-serif",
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
    letterSpacing: "-0.5px",
  },
  navLinks: { display: "flex", gap: "30px" },
  navLink: {
    textDecoration: "none",
    color: "#666",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    padding: "5px 0",
  },
  container: {
    width: "440px",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    paddingTop: "100px",
    paddingBottom: "40px",
  },
  titlePage: { textAlign: "center", marginBottom: "8px" },
  card: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "20px 24px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    marginBottom: "14px",
    border: "1px solid #e8e8e8",
  },
  cardTitle: {
    fontSize: "15px",
    fontWeight: "bold",
    color: "#222",
    margin: "0 0 10px 0",
  },
  divider: { height: "1px", backgroundColor: "#eeeeee", marginBottom: "16px" },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    marginBottom: "12px",
  },
  label: { fontSize: "13px", fontWeight: "bold", color: "#555" },
  input: {
    padding: "10px 12px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: "white",
  },
  inputWrapper: {
    display: "flex",
    alignItems: "center",
    borderRadius: "6px",
    border: "1px solid #ddd",
    backgroundColor: "white",
    overflow: "hidden",
  },
  inputInner: {
    flex: 1,
    padding: "10px 12px",
    fontSize: "14px",
    border: "none",
    outline: "none",
    backgroundColor: "transparent",
  },
  eyeButton: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "0 10px",
    display: "flex",
    alignItems: "center",
  },
  passwordHint: {
    fontSize: "12px",
    color: "#bbb",
    marginTop: "-6px",
    marginBottom: "12px",
  },
  errorText: { fontSize: "12px", color: "#e05252", margin: "3px 0 0 0" },
  successText: { fontSize: "12px", color: "#4caf50", margin: "3px 0 0 0" },
  messageBanner: {
    padding: "10px 14px",
    borderRadius: "6px",
    border: "1px solid",
    fontSize: "13px",
    marginBottom: "12px",
  },
  buttonRow: { display: "flex", gap: "10px" },
  cancelButton: {
    flex: 1,
    padding: "10px",
    fontSize: "14px",
    cursor: "pointer",
    borderRadius: "6px",
    backgroundColor: "white",
    color: "#333",
    fontWeight: "bold",
    border: "1px solid #ccc",
  },
  saveButton: {
    flex: 1,
    padding: "10px",
    fontSize: "14px",
    cursor: "pointer",
    borderRadius: "6px",
    backgroundColor: "black",
    color: "white",
    fontWeight: "bold",
    border: "none",
  },
};

export default ProfilePage;
