import { Link, useNavigate, useLocation } from "react-router-dom";

function NavigationBar() {
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  }

  const isActive = (path) => location.pathname === path;

  const linkSpan = (path) => ({
    fontFamily: "Arial, sans-serif",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    padding: "6px 14px",
    borderRadius: "20px",
    display: "inline-block",
    backgroundColor: isActive(path) ? "#111827" : "transparent",
    color: isActive(path) ? "#ffffff" : "#374151",
    letterSpacing: "0.2px",
  });

  const logoutSpan = {
    fontFamily: "Arial, sans-serif",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    color: "#374151",
    letterSpacing: "0.2px",
  };

  return (

    <div style={s.navbar}>
      {/* Logo */}
      <div style={s.logoWrap}>
        <span style={s.logoText}>StudyTrackr</span>
      </div>

      {/* Nav Links — centered */}
      <div style={s.navLinks}>
        <Link to="/dashboard" style={{ textDecoration: "none" }}>
          <span style={linkSpan("/dashboard")}>Dashboard</span>
        </Link>
        <Link to="/history" style={{ textDecoration: "none" }}>
          <span style={linkSpan("/history")}>History</span>
        </Link>
        <Link to="/subjects" style={{ textDecoration: "none" }}>
          <span style={linkSpan("/subjects")}>Subjects</span>
        </Link>
        <Link to="/timer" style={{ textDecoration: "none" }}>
          <span style={linkSpan("/timer")}>Timer</span>
        </Link>
        <Link to="/schedule" style={{ textDecoration: "none" }}>
          <span style={linkSpan("/schedule")}>Schedule</span>
        </Link>
        <Link to="/goals" style={{ textDecoration: "none" }}>
          <span style={linkSpan("/goals")}>Goals</span>
        </Link>
        <Link to="/profile" style={{ textDecoration: "none" }}>
          <span style={linkSpan("/profile")}>Profile</span>
        </Link>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        style={s.logoutBtn}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#f3f4f6")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "transparent")
        }
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#374151"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        <span style={logoutSpan}>Logout</span>
      </button>
    </div>
  );
}

const s = {
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: 64,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 32px",
    backgroundColor: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid #f0f0f0",
    boxShadow: "0 1px 12px rgba(0,0,0,0.06)",
    zIndex: 1000,
  },
  logoWrap: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: "linear-gradient(135deg, #111827, #374151)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  logoText: {
    fontSize: "17px",
    fontWeight: "800",
    color: "#111827",
    letterSpacing: "-0.5px",
    fontFamily: "Arial, sans-serif",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
  },
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    background: "transparent",
    border: "none",
    cursor: "pointer",
    borderRadius: 20,
    padding: "6px 10px",
    color: "#374151",
    transition: "background-color 0.2s",
  },
};

export default NavigationBar;
