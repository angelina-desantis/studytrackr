import { Link, useNavigate } from "react-router-dom";

function NavigationBar() {

  const navigate = useNavigate();

  // Logout out of current session
  function handleLogout() { 
    localStorage.removeItem("userId");
    navigate("/login", { replace: true });
  }

  // Returns the entire navigation bar and its components
  return (
    <div style={navbarStyles.navbar}>
      <div style={navbarStyles.logo}>StudyTrackr</div>
      <div style={navbarStyles.navLinks}>
        <Link to="/register" style={navbarStyles.navLink}>Register</Link>
        <span onClick={handleLogout} style={navbarStyles.navLink}>Logout</span>
        <Link to="/dashboard" style={navbarStyles.navLink}>Dashboard</Link>
        <Link to="/subjects" style={navbarStyles.navLink}>Subjects</Link>
        <Link to="/timer" style={navbarStyles.navLink}>Timer</Link>
        <Link to="/profile" style={navbarStyles.navLink}>Profile</Link>
      </div>
    </div>
  );
}

// Navigation Bar Styles
const navbarStyles = {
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
  navLinks: { 
    display: "flex", 
    gap: "30px" 
  },
  navLink: {
    textDecoration: "none",
    color: "#666",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    padding: "5px 0",
  },
};

export default NavigationBar;